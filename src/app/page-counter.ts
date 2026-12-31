import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

/** The visit counter (GoatCounter, see analytics/). */
const COUNTER = 'https://stats.janton.dev/count';

/** Copies of the site elsewhere, such as a dev server, count nothing. */
const COUNTED_HOST = 'janton.dev';

/**
 * Pages that are never counted. The page for people who removed StartDesk says
 * that nothing is sent until they answer.
 */
const UNCOUNTED = ['/startdesk/removed'];

/** Query parameters that say which link brought someone here. Any others stay in the browser. */
const LINK_PARAMS = ['ref', 'utm_source', 'utm_campaign'];

export interface PageView {
  path: string;
  title: string;
  /** Where the visitor came from; empty when moving between pages of this site. */
  referrer: string;
  search: string;
  screenWidth: number;
  automated: boolean;
}

/** The part of a router address that is counted: no query and nothing after #, which can hold StartDesk's version. */
export function countedPath(url: string): string | null {
  const path = url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return UNCOUNTED.includes(path) ? null : path;
}

export function counterAddress(view: PageView): string {
  const params = new URLSearchParams({ p: view.path, t: view.title, s: String(view.screenWidth) });
  if (view.referrer) params.set('r', view.referrer);
  const from = new URLSearchParams(view.search);
  const kept = new URLSearchParams();
  for (const name of LINK_PARAMS) {
    const value = from.get(name);
    if (value) kept.set(name, value);
  }
  if (kept.size) params.set('q', `?${kept}`);
  // GoatCounter's code for a browser run by a script, which it leaves out of the numbers.
  if (view.automated) params.set('b', '153');
  // Keeps a cache from answering for the counter.
  params.set('rnd', Math.random().toString(36).slice(2, 7));
  return `${COUNTER}?${params}`;
}

/**
 * Counts page views, without cookies or anything kept in the browser. The
 * privacy policy says what is sent, so change both together. The StartDesk demo
 * is a page of its own in a frame, without this code, so it is never counted.
 */
@Injectable({ providedIn: 'root' })
export class PageCounter {
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly inBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  start(): void {
    // Not while the build writes the pages, and not inside someone else's frame.
    const view = this.doc.defaultView;
    if (!this.inBrowser || !view || view !== view.parent || this.doc.location.hostname !== COUNTED_HOST) return;

    let last: string | null = null;
    let first = true;
    this.router.events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      const path = countedPath(event.urlAfterRedirects);
      const arriving = first;
      first = false;
      // Jumping to a #section of the same page isn't another view.
      if (path === last) return;
      last = path;
      if (path === null) return;
      const referrer = arriving ? this.doc.referrer : '';
      const search = arriving ? this.doc.location.search : '';
      // After the page has set its title.
      setTimeout(() =>
        this.whenShown(() => {
          view.navigator.sendBeacon?.(
            counterAddress({
              path,
              title: this.doc.title,
              referrer,
              search,
              screenWidth: view.screen.width,
              automated: view.navigator.webdriver === true,
            }),
          );
        }),
      );
    });
  }

  /** A page opened in a background tab, or loaded ahead by the browser, counts once someone looks at it. */
  private whenShown(count: () => void): void {
    if (this.doc.visibilityState === 'visible') {
      count();
      return;
    }
    const shown = () => {
      if (this.doc.visibilityState !== 'visible') return;
      this.doc.removeEventListener('visibilitychange', shown);
      count();
    };
    this.doc.addEventListener('visibilitychange', shown);
  }
}
