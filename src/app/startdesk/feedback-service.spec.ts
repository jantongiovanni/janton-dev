import { postToService } from './feedback-service';

describe('postToService', () => {
  it('posts what the service takes, and believes only its own yes', async () => {
    const answer = (body: string, status = 200) =>
      jasmine.createSpy('fetch').and.resolveTo(new Response(body, { status }));
    const message = { kind: 'feedback', message: 'Hi', about: 'StartDesk 1.0.0' } as const;
    const ok = answer('{"sent":true}');
    expect(await postToService(message, ok)).toBe('sent');
    const [url, init] = ok.calls.mostRecent().args;
    expect(url).toBe('/api/feedback');
    expect(init.keepalive).toBeTrue();
    expect(JSON.parse(init.body)).toEqual(message);
    expect(await postToService(message, answer('{"sent":false}', 429))).toBe('busy');
    expect(await postToService(message, answer('{"sent":false}', 502))).toBe('failed');
    expect(await postToService(message, answer('<!doctype html>'))).toBe('failed');
  });
});
