import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createFeedbackServer, createLimiter, createResendSender, feedbackEmail, parseFeedback } from './server.mjs';

const addresses = { from: 'StartDesk <from@example.com>', to: 'joe@example.com' };

let sent = [];
let sendResult = async () => true;
let allowed = true;
const server = createFeedbackServer({
  ...addresses,
  send: async (email) => {
    sent.push(email);
    return sendResult();
  },
  allow: () => allowed,
});
let url;
before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  url = `http://127.0.0.1:${server.address().port}/api/feedback`;
});
after(() => server.close());

const post = (body) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

test('emails a message, with the sender as the reply address', async () => {
  sent = [];
  const response = await post({ kind: 'bug', message: ' Cards jump ', email: 'ann@example.com', about: 'StartDesk 1.0.0' });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), '*');
  assert.deepEqual(await response.json(), { sent: true });
  assert.deepEqual(sent, [
    {
      ...addresses,
      subject: 'StartDesk bug report',
      text: 'Cards jump\n\n---\nReply to: ann@example.com\nSent from: StartDesk 1.0.0\n',
      reply_to: 'ann@example.com',
    },
  ]);
});

test('has no reply address when none was given', () => {
  const email = feedbackEmail({ kind: 'feedback', message: 'Hi', email: '', about: '' }, addresses);
  assert.equal('reply_to' in email, false);
  assert.match(email.text, /no address given/);
});

test('answers the preflight a browser sends first', async () => {
  const response = await fetch(url, { method: 'OPTIONS' });
  assert.equal(response.status, 204);
  assert.match(response.headers.get('access-control-allow-methods'), /POST/);
  assert.match(response.headers.get('access-control-allow-headers'), /Content-Type/);
});

test('refuses what the Feedback page would not send', async () => {
  sent = [];
  const good = { kind: 'feedback', message: 'Hi' };
  for (const bad of [
    'not json',
    'null',
    { ...good, kind: 'toString' },
    { ...good, message: '   ' },
    { ...good, message: 'x'.repeat(5001) },
    { ...good, email: 'a@example.com, b@example.com' },
    { ...good, email: 'a@example.com\nBcc: b@example.com' },
    { ...good, about: 7 },
  ]) {
    assert.equal((await post(bad)).status, 400, JSON.stringify(bad).slice(0, 60));
  }
  assert.equal((await post('x'.repeat(40_000))).status, 413);
  assert.deepEqual(sent, []);
  assert.ok(parseFeedback(JSON.stringify(good)));
});

test('says when it is too busy, and when the email did not go out', async (t) => {
  t.mock.method(console, 'error', () => {});
  allowed = false;
  assert.equal((await post({ kind: 'feedback', message: 'Hi' })).status, 429);
  allowed = true;
  sendResult = async () => false;
  assert.equal((await post({ kind: 'feedback', message: 'Hi' })).status, 502);
  sendResult = () => Promise.reject(new Error('offline'));
  assert.equal((await post({ kind: 'feedback', message: 'Hi' })).status, 502);
  sendResult = async () => true;
});

test('limits each sender by the hour and everyone by the day', () => {
  let time = 0;
  const allow = createLimiter({ perSender: 2, perDay: 4, now: () => time });
  assert.deepEqual([allow('a'), allow('a'), allow('a'), allow('b')], [true, true, false, true]);
  time += 60 * 60 * 1000;
  assert.deepEqual([allow('a'), allow('a')], [true, false]);
  time += 23 * 60 * 60 * 1000;
  assert.equal(allow('b'), true);
});

test('forgets an address after an hour, with no other message to prompt it', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const allow = createLimiter({ perSender: 2, perDay: 4 });
  allow('a');
  t.mock.timers.tick(30 * 60 * 1000);
  allow('b');
  assert.deepEqual(allow.remembered(), ['a', 'b']);
  t.mock.timers.tick(30 * 60 * 1000);
  assert.deepEqual(allow.remembered(), ['b']);
  t.mock.timers.tick(30 * 60 * 1000);
  assert.deepEqual(allow.remembered(), []);
});

test('hands the email to Resend with the key', async (t) => {
  t.mock.method(console, 'error', () => {});
  const calls = [];
  const request = (status) => async (...args) => {
    calls.push(args);
    return new Response(JSON.stringify({ message: 'why' }), { status });
  };
  assert.equal(await createResendSender('re_key', request(200))({ subject: 'Hi' }), true);
  const [address, init] = calls[0];
  assert.equal(address, 'https://api.resend.com/emails');
  assert.equal(init.headers.Authorization, 'Bearer re_key');
  assert.ok(init.headers['User-Agent']);
  assert.equal(await createResendSender('re_key', request(403))({ subject: 'Hi' }), false);
});
