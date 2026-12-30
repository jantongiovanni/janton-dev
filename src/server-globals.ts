/**
 * Browser features the pages reach for as they start, doing nothing while the
 * build renders each page to HTML. The page in a real browser runs its own.
 */
const nothing = () => {};

class Observer {
  observe = nothing;
  unobserve = nothing;
  disconnect = nothing;
}

const view = {
  addEventListener: nothing,
  removeEventListener: nothing,
  scrollTo: nothing,
  setTimeout: () => 0,
  // Motion is off, and the page is not wide enough for the live demo.
  matchMedia: (query: string) => ({
    matches: query.includes('prefers-reduced-motion'),
    addEventListener: nothing,
    removeEventListener: nothing,
  }),
  location: { origin: '', hash: '' },
  innerWidth: 0,
  innerHeight: 0,
  scrollY: 0,
};

const missing: Record<string, unknown> = {
  window: view,
  navigator: { userAgent: '', platform: '' },
  requestAnimationFrame: () => 0,
  cancelAnimationFrame: nothing,
  getComputedStyle: () => ({ position: '', scrollMarginTop: '0' }),
  IntersectionObserver: Observer,
  ResizeObserver: Observer,
};

for (const [name, value] of Object.entries(missing)) {
  if (!(name in globalThis)) Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}
