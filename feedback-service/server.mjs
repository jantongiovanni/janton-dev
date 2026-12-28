/**
 * Receives messages from StartDesk's Feedback page and emails them through
 * Resend. It has no dependencies and stores nothing: a message that can't be
 * emailed is refused, and StartDesk keeps it for the sender to try again.
 */
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const MAX_BODY_BYTES = 32 * 1024;
const MAX_MESSAGE_LENGTH = 5000;
const HOUR_MS = 60 * 60 * 1000;

const SUBJECTS = { feedback: 'StartDesk feedback', bug: 'StartDesk bug report' };

/** Any page may post: an extension's origin differs per browser, and Firefox's per install. */
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

/** The message to email, or null when the body isn't one the Feedback page would send. */
export function parseFeedback(body) {
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  if (typeof data !== 'object' || data === null) return null;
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

/** Hands an email to Resend; true once Resend has taken it. */
export function createResendSender(apiKey, request = fetch) {
  return async (email) => {
    const response = await request('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        // Resend turns away requests without one.
        'User-Agent': 'startdesk-feedback/1.0',
      },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      // Resend's reason, such as an unverified domain; never the message itself.
      const reason = await response.json().catch(() => null);
      console.error(`Resend refused an email: ${response.status} ${reason?.message ?? ''}`);
    }
    return response.ok;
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

/** Answers on any path, so it works whether or not the proxy strips /api/feedback. */
export function createFeedbackServer({ from, to, send, allow }) {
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
      const feedback = parseFeedback(body);
      if (!feedback) {
        answer(400, { sent: false });
        return;
      }
      if (!allow(senderOf(request))) {
        answer(429, { sent: false });
        return;
      }
      const sent = await send(feedbackEmail(feedback, { from, to }));
      answer(sent ? 200 : 502, { sent });
    } catch (error) {
      console.error('Feedback failed:', error instanceof Error ? error.message : error);
      if (!response.headersSent) answer(502, { sent: false });
    }
  });
}

function main() {
  const { RESEND_API_KEY, FEEDBACK_TO, FEEDBACK_FROM, PORT } = process.env;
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
  });
  const port = Number(PORT) || 3000;
  server.listen(port, () => console.log(`Feedback service listening on ${port}`));
  process.on('SIGTERM', () => server.close());
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
