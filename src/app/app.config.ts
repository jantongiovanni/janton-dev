import { ViewportScroller } from '@angular/common';
import { APP_INITIALIZER, ApplicationConfig, inject } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { PageCounter } from './page-counter';

/**
 * Where a link to #section should land: the section's own CSS
 * scroll-margin-top, as it would for an in-page link. The router's anchor
 * scrolling ignores scroll margins otherwise.
 */
function scrollMarginOffset(): [number, number] {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  return [0, target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0];
}

export const appConfig: ApplicationConfig = {
  providers: [
    // Takes over the HTML the build wrote instead of drawing the page again.
    provideClientHydration(),
    // New pages open at the top (or at their #section), and Back returns to
    // where you were.
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withEnabledBlockingInitialNavigation(),
    ),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const scroller = inject(ViewportScroller);
        return () => scroller.setOffset(scrollMarginOffset);
      },
    },
    // Listening before the first page opens, so that one counts too.
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const counter = inject(PageCounter);
        return () => counter.start();
      },
    },
  ],
};
