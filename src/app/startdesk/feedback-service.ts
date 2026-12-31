/** `busy` is the service turning messages down for now, and `failed` is everything else. */
export type SendResult = 'sent' | 'busy' | 'failed';

/** What the service (feedback-service/ in this repo) takes from the site. */
export type ServiceMessage =
  | { kind: 'feedback'; message: string; about: string }
  /** Someone to email when StartDesk is ready for Firefox. */
  | { kind: 'firefox'; email: string };

/** Never rejects: a message that didn't go out is a result to show. */
export async function postToService(
  message: ServiceMessage,
  request: typeof fetch = (...args) => fetch(...args),
): Promise<SendResult> {
  try {
    // Not janton.dev's full address, so a preview of the site elsewhere can't send anything.
    const response = await request('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
      // Many people close the tab right after answering, and the answer should still go out.
      keepalive: true,
    });
    if (response.status === 429) return 'busy';
    const answer = await response.json();
    return response.ok && answer?.sent === true ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
