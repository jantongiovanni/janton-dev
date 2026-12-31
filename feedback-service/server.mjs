/**
 * Receives messages from StartDesk's Feedback page and emails them through
 * Resend. It has no dependencies and stores nothing: a message that can't be
 * emailed is refused, and StartDesk keeps it for the sender to try again.
 *
 * It also takes the addresses people leave on janton.dev/startdesk to hear when
 * StartDesk is ready for Firefox, and saves them to a list in Resend.
 */
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const MAX_BODY_BYTES = 32 * 1024;
const MAX_MESSAGE_LENGTH = 5000;
const HOUR_MS = 60 * 60 * 1000;
const RESEND = 'https://api.resend.com';

const SUBJECTS = { feedback: 'StartDesk feedback', bug: 'StartDesk bug report' };

/** Any page may post: an extension's origin differs per browser, and Firefox's per install. */
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

function parseObject(body) {
  try {
    const data = JSON.parse(body);
    return typeof data === 'object' ? data : null;
  } catch {
    return null;
  }
}

/** The address to tell about Firefox, or null when the body isn't what the site's form sends. */
export function parseSignup(body) {
  const { kind, email } = parseObject(body) ?? {};
  if (kind !== 'firefox' || typeof email !== 'string' || email.length > 254) return null;
  return /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) ? email : null;
}

/** The message to email, or null when the body isn't one the Feedback page would send. */
export function parseFeedback(body) {
  const data = parseObject(body);
  if (!data) return null;
  const { kind, message, email = '', about = '' } = data;
  if (!Object.hasOwn(SUBJECTS, kind)) return null;
  if (typeof message !== 'string' || !message.trim() || message.length > MAX_MESSAGE_LENGTH) return null;
  if (typeof email !== 'string' || email.length > 254) return null;
  if (email && !/^[^\s@<>,;"]+@[^\s@<>,;"]+$/.test(email)) return null;
  if (typeof about !== 'string' || about.length > 200) return null;
  return { kind, message: message.trim(), email, about };
}

/** The email for one message; replying to it answers the sender, when they left an address. */
export function feedbackEmail({ kind, message, email, about }, { from, to }) {
  const details = [`Reply to: ${email || 'no address given'}`, ...(about ? [`Sent from: ${about}`] : [])];
  return {
    from,
    to,
    subject: SUBJECTS[kind],
    text: `${message}\n\n---\n${details.join('\n')}\n`,
    ...(email ? { reply_to: email } : {}),
  };
}

/** What arrives when an address couldn't go on the list, so that it isn't lost. */
export function signupEmail(email, { from, to }) {
  return {
    from,
    to,
    subject: 'StartDesk for Firefox sign-up',
    text: `${email} wants an email when StartDesk is ready for Firefox.\n\n---\nThis address is not on the list in Resend. Add it there by hand.\n`,
  };
}

/**
 * Lets `perSender` messages an hour through from one address, and `perDay` in
 * all, so a flood stays under what the email account may send. Kept in memory,
 * and an address for that hour only, as the privacy policy promises.
 */
export function createLimiter({ perSender, perDay, now = Date.now }) {
  const senders = new Map();
  let all = [];
  const forgetOld = () => {
    const time = now();
    all = all.filter((at) => time - at < 24 * HOUR_MS);
    for (const [key, times] of senders) {
      const recent = times.filter((at) => time - at < HOUR_MS);
      if (recent.length > 0) senders.set(key, recent);
      else senders.delete(key);
    }
  };
  const allow = (sender) => {
    forgetOld();
    const time = now();
    const mine = senders.get(sender) ?? [];
    if (mine.length >= perSender || all.length >= perDay) return false;
    senders.set(sender, [...mine, time]);
    all.push(time);
    setTimeout(forgetOld, HOUR_MS).unref();
    return true;
  };
  return Object.assign(allow, { remembered: () => [...senders.keys()] });
}

/** Asks Resend for something; its answer, or null when it refused. `what` goes in the log, never an address or a message. */
async function askResend(apiKey, request, path, what, body) {
  const response = await request(`${RESEND}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      // Resend turns away requests without one.
      'User-Agent': 'startdesk-feedback/1.0',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  });
  const answer = await response.json().catch(() => null);
  if (response.ok) return answer ?? {};
  // Resend's reason, such as an unverified domain.
  console.error(`Resend refused ${what}: ${response.status} ${answer?.message ?? ''}`);
  return null;
}

/** Hands an email to Resend; true once Resend has taken it. */
export function createResendSender(apiKey, request = fetch) {
  return async (email) => (await askResend(apiKey, request, '/emails', 'an email', email)) !== null;
}

/**
 * Puts an address on a list (a "segment") in Resend; true once it is there.
 * Resend doesn't say how it answers when it already has the address, so only
 * the second step decides, and it works for new and known addresses alike.
 */
export function createResendList(apiKey, segmentId, request = fetch) {
  return async (email) => {
    const contact = await askResend(apiKey, request, '/contacts', 'a contact', { email, unsubscribed: false });
    const who = encodeURIComponent(contact?.id ?? email);
    const path = `/contacts/${who}/segments/${encodeURIComponent(segmentId)}`;
    return (await askResend(apiKey, request, path, 'a contact for the list', {})) !== null;
  };
}

/** The sender's address: the last one the proxy in front added, since a client can make up the others. */
function senderOf(request) {
  const forwarded = String(request.headers['x-forwarded-for'] ?? '').split(',').at(-1).trim();
  return forwarded || request.socket.remoteAddress || 'unknown';
}

/** The whole body as text, or null once it is too long to be feedback. */
async function readBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/**
 * Answers on any path, so it works whether or not the proxy strips /api/feedback.
 * `list` puts an address on the Firefox list. When it can't, or there is none,
 * the address is emailed like feedback.
 */
export function createFeedbackServer({ from, to, send, allow, list, allowSignup }) {
  const onList = async (address) => {
    try {
      return list ? await list(address) : false;
    } catch (error) {
      console.error('Saving a sign-up failed:', error instanceof Error ? error.message : error);
      return false;
    }
  };

  return createServer(async (request, response) => {
    const answer = (status, body) => {
      response.writeHead(status, { ...CORS_HEADERS, 'Content-Type': 'application/json' });
      response.end(JSON.stringify(body));
    };
    try {
      if (request.method === 'OPTIONS') {
        response.writeHead(204, CORS_HEADERS).end();
        return;
      }
      if (request.method === 'GET' || request.method === 'HEAD') {
        answer(200, { ok: true });
        return;
      }
      if (request.method !== 'POST') {
        answer(405, { sent: false });
        return;
      }
      const body = await readBody(request);
      if (body === null) {
        response.setHeader('Connection', 'close');
        answer(413, { sent: false });
        return;
      }
      const signup = parseSignup(body);
      const feedback = signup ? null : parseFeedback(body);
      if (!signup && !feedback) {
        answer(400, { sent: false });
        return;
      }
      const sender = senderOf(request);
      if (signup) {
        if (!allowSignup(sender)) {
          answer(429, { sent: false });
          return;
        }
        if (await onList(signup)) {
          answer(200, { sent: true });
          return;
        }
      }
      if (!allow(sender)) {
        answer(429, { sent: false });
        return;
      }
      const sent = await send(signup ? signupEmail(signup, { from, to }) : feedbackEmail(feedback, { from, to }));
      answer(sent ? 200 : 502, { sent });
    } catch (error) {
      console.error('Feedback failed:', error instanceof Error ? error.message : error);
      if (!response.headersSent) answer(502, { sent: false });
    }
  });
}

function main() {
  const { RESEND_API_KEY, FEEDBACK_TO, FEEDBACK_FROM, FIREFOX_SEGMENT_ID, PORT } = process.env;
  if (!RESEND_API_KEY || !FEEDBACK_TO) {
    console.error('Set RESEND_API_KEY and FEEDBACK_TO.');
    process.exit(1);
  }
  const server = createFeedbackServer({
    // Resend's own address, which may only write to the account's owner, until a domain is verified.
    from: FEEDBACK_FROM || 'StartDesk <onboarding@resend.dev>',
    to: FEEDBACK_TO,
    send: createResendSender(RESEND_API_KEY),
    // Resend's free plan sends 100 a day.
    allow: createLimiter({ perSender: 10, perDay: 90 }),
    list: FIREFOX_SEGMENT_ID ? createResendList(RESEND_API_KEY, FIREFOX_SEGMENT_ID) : null,
    // Resend's free plan holds 1,000 contacts.
    allowSignup: createLimiter({ perSender: 10, perDay: 500 }),
  });
  const port = Number(PORT) || 3000;
  server.listen(port, () => console.log(`Feedback service listening on ${port}`));
  process.on('SIGTERM', () => server.close());
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
