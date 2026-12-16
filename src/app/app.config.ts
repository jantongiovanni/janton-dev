import { ViewportScroller } from '@angular/common';
import { APP_INITIALIZER, ApplicationConfig, inject } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';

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
    // New pages open at the top (or at their #section), and Back returns to
    // where you were.
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const scroller = inject(ViewportScroller);
        return () => scroller.setOffset(scrollMarginOffset);
      },
    },
  ],
};
