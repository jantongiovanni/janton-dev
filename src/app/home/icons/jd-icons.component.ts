import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * The homepage's shared SVG symbols, referenced with `<use href="#jd-…">`:
 * the ribbon J (cut from the same folds as the StartDesk S; the full icon is
 * src/favicon/favicon.svg), the StartDesk ribbon S and the brand marks on links.
 * Brand paths are from Simple Icons (CC0).
 */
@Component({
  selector: 'jd-icons',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg class="jd-sprite" focusable="false">
      <defs>
        <linearGradient id="jd-ga" gradientUnits="userSpaceOnUse" x1="100" y1="15" x2="159" y2="83"><stop offset="0" stop-color="#84ECF6" /><stop offset="1" stop-color="#3EC6EA" /></linearGradient>
        <linearGradient id="jd-gb" gradientUnits="userSpaceOnUse" x1="100" y1="15" x2="41" y2="83"><stop offset="0" stop-color="#3DBBE8" /><stop offset="1" stop-color="#2796DA" /></linearGradient>
        <linearGradient id="jd-gc" gradientUnits="userSpaceOnUse" x1="41" y1="66" x2="159" y2="134"><stop offset="0" stop-color="#6BE5F3" /><stop offset="1" stop-color="#2F86EA" /></linearGradient>
        <linearGradient id="jd-gd" gradientUnits="userSpaceOnUse" x1="159" y1="117" x2="100" y2="185"><stop offset="0" stop-color="#1B4FBE" /><stop offset="1" stop-color="#2466D6" /></linearGradient>
        <linearGradient id="jd-ge" gradientUnits="userSpaceOnUse" x1="100" y1="151" x2="41" y2="151"><stop offset="0" stop-color="#3486EE" /><stop offset="1" stop-color="#2A6CDD" /></linearGradient>
        <linearGradient id="jd-gj" gradientUnits="userSpaceOnUse" x1="129" y1="37" x2="129" y2="151"><stop offset="0" stop-color="#5CDDF2" /><stop offset="1" stop-color="#2F86EA" /></linearGradient>
      </defs>
      <symbol id="jd-j" viewBox="41.1 32 117.8 153">
        <polygon points="102,149.85 100,151 41.1,117 41.1,151 100,185 102,183.85" fill="url(#jd-ge)" />
        <polygon points="129.45,131 158.9,148 158.9,151 100,185 100,151 129.45,134" fill="url(#jd-gd)" />
        <polygon points="129.45,32 158.9,49 158.9,151 129.45,134" fill="url(#jd-gj)" />
        <polyline points="129.45,33 158.9,50" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" />
        <polyline points="41.1,118 100,152" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.4" />
      </symbol>
      <symbol id="jd-startdesk" viewBox="30 10 140 180">
        <polygon points="100,15 41.1,49 41.1,83 100,49" fill="url(#jd-gb)" />
        <polygon points="100,15 158.9,49 158.9,83 100,49" fill="url(#jd-ga)" />
        <polygon points="158.9,117 100,151 100,185 158.9,151" fill="url(#jd-gd)" />
        <polygon points="100,151 41.1,117 41.1,151 100,185" fill="url(#jd-ge)" />
        <polygon points="41.1,49 158.9,117 158.9,151 41.1,83" fill="url(#jd-gc)" />
        <polyline points="100,16 158.9,50" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" />
        <polyline points="41.1,50 158.9,118" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.4" />
        <polyline points="41.1,118 100,152" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.4" />
      </symbol>
      <symbol id="jd-arrow" viewBox="0 0 24 24">
        <path d="M7 17 17 7M8.5 7H17v8.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </symbol>
      <symbol id="jd-step-arrow" viewBox="0 0 76 68">
        <path d="M2 34H72M45 7 72 34 45 61" fill="none" stroke="currentColor" stroke-width="7" />
      </symbol>
      <symbol id="jd-github" viewBox="0 0 24 24">
        <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </symbol>
      <symbol id="jd-linkedin" viewBox="0 0 24 24">
        <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </symbol>
      <symbol id="jd-bluesky" viewBox="0 0 24 24">
        <path fill="currentColor" d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026" />
      </symbol>
      <symbol id="jd-codepen" viewBox="0 0 24 24">
        <path fill="currentColor" d="M18.144 13.067v-2.134L16.55 12zm1.276 1.194a.628.628 0 01-.006.083l-.005.028-.011.053-.01.031c-.005.016-.01.031-.017.047l-.014.03a.78.78 0 01-.021.043l-.019.03a.57.57 0 01-.08.1l-.026.025a.602.602 0 01-.036.03l-.029.022-.01.008-6.782 4.522a.637.637 0 01-.708 0L4.864 14.79l-.01-.008a.599.599 0 01-.065-.052l-.026-.025-.032-.034-.021-.028a.588.588 0 01-.067-.11l-.014-.031a.644.644 0 01-.017-.047l-.01-.03c-.004-.018-.008-.036-.01-.054l-.006-.028a.628.628 0 01-.006-.083V9.739c0-.028.002-.055.006-.083l.005-.027.011-.054.01-.03a.574.574 0 01.12-.217l.031-.034.026-.025a.62.62 0 01.065-.052l.01-.008 6.782-4.521a.638.638 0 01.708 0l6.782 4.521.01.008.03.022.035.03c.01.008.017.016.026.025a.545.545 0 01.08.1l.019.03a.633.633 0 01.021.043l.014.03c.007.016.012.032.017.047l.01.031c.004.018.008.036.01.054l.006.027a.619.619 0 01.006.083zM12 0C5.373 0 0 5.372 0 12 0 18.627 5.373 24 12 24c6.628 0 12-5.372 12-12 0-6.627-5.372-12-12-12m0 10.492L9.745 12 12 13.51 14.255 12zm.638 4.124v2.975l4.996-3.33-2.232-1.493zm-6.272-.356l4.996 3.33v-2.974l-2.764-1.849zm11.268-4.52l-4.996-3.33v2.974l2.764 1.85zm-6.272-.356V6.41L6.366 9.74l2.232 1.493zm-5.506 1.549v2.134L7.45 12Z" />
      </symbol>
      <symbol id="jd-chrome" viewBox="0 0 24 24">
        <path fill="currentColor" d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z" />
      </symbol>
    </svg>
  `,
})
export class JdIconsComponent {}
