import { Injectable, isDevMode } from '@angular/core';

/** Why someone removed StartDesk, in the order the page offers them. */
export const REASONS = [
  'Missing something I need',
  'Prefer my old new tab',
  'Too slow or buggy',
  'Too complicated',
  'Just trying it out',
] as const;

/** Says nothing by itself, so it is sent only with some words. */
export const OTHER = 'Something else';

/** `busy` is the service turning messages down for now, and `failed` is everything else. */
export type SendResult = 'sent' | 'busy' | 'failed';

/**
 * StartDesk's version, from the page's address: /startdesk/removed#v=1.0.0.
 * The part after # never leaves the browser by itself, so opening the page
 * tells the server nothing about the StartDesk that was removed.
 */
export function versionFrom(hash: string): string | null {
  return /^#v=(\d+(?:\.\d+){1,3})$/.exec(hash)?.[1] ?? null;
}

/** Most specific first: Edge and Opera also call themselves Chrome. */
const BROWSERS: ReadonlyArray<[name: string, version: RegExp]> = [
  ['Edge', /Edg\/(\d+)/],
  ['Opera', /OPR\/(\d+)/],
  ['Firefox', /Firefox\/(\d+)/],
  ['Chrome', /Chrome\/(\d+)/],
];

const SYSTEMS: ReadonlyArray<[name: string, pattern: RegExp]> = [
  ['Windows', /Windows/],
  ['ChromeOS', /CrOS/],
  ['macOS', /Mac OS X/],
  ['Linux', /Linux/],
];

/** What goes with an answer, worded as on StartDesk's own Feedback page: "StartDesk 1.0.0, Chrome 143 on Windows". */
export function describeSender(version: string | null, userAgent: string): string {
  const browser = BROWSERS.flatMap(([name, pattern]) => {
    const match = pattern.exec(userAgent);
    return match ? [`${name} ${match[1]}`] : [];
  })[0];
  const system = SYSTEMS.find(([, pattern]) => pattern.test(userAgent))?.[0];
  return [
    version ? `StartDesk ${version}` : 'StartDesk',
    `${browser ?? 'Unknown browser'}${system ? ` on ${system}` : ''}`,
  ].join(', ');
}

/** Sends an answer through the feedback service (feedback-service/), which emails it like any feedback. */
@Injectable({ providedIn: 'root' })
export class RemovedAnswerSender {
  /** Never rejects: an answer that didn't go out is a result to show. */
  async send(message: string, about: string): Promise<SendResult> {
    if (isDevMode()) {
      console.info('Answer (dev, not sent)', { message, about });
      return 'sent';
    }
    return postAnswer(message, about);
  }
}

export async function postAnswer(
  message: string,
  about: string,
  request: typeof fetch = (...args) => fetch(...args),
): Promise<SendResult> {
  try {
    // Not janton.dev's full address, so a preview of the site elsewhere can't send anything.
    const response = await request('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'feedback', message, about }),
      // Most people close the tab right after answering, and the answer should still go out.
      keepalive: true,
    });
    if (response.status === 429) return 'busy';
    const answer = await response.json();
    return response.ok && answer?.sent === true ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
