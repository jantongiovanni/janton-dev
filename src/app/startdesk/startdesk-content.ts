/**
 * Everything on janton.dev/startdesk that is likely to change before launch:
 * store links, demo presets and the copy lists. Headline copy lives in the
 * templates next to its layout.
 */

export type Browser = 'chrome' | 'edge' | 'firefox';

// TODO(launch): real store listing URLs. Until then every install button
// scrolls to the closing call to action.
export const STORE_LINKS: Record<Browser, string> = {
  chrome: '#install',
  edge: '#install',
  firefox: '#install',
};

export const BROWSER_NAMES: Record<Browser, string> = {
  chrome: 'Chrome',
  edge: 'Edge',
  firefox: 'Firefox',
};

/** The browser the visitor is in, so the main button installs for it. */
export function detectBrowser(userAgent: string): Browser {
  if (/Firefox\//.test(userAgent)) return 'firefox';
  if (/Edg\//.test(userAgent)) return 'edge';
  return 'chrome';
}

export type InstallTarget = {
  browser: Browser;
  name: string;
  href: string;
  /** The other two browsers, for "Also for ..." lines. */
  others: { browser: Browser; name: string; href: string }[];
};

export function installTarget(browser: Browser): InstallTarget {
  const all: Browser[] = ['chrome', 'edge', 'firefox'];
  return {
    browser,
    name: BROWSER_NAMES[browser],
    href: STORE_LINKS[browser],
    others: all
      .filter((b) => b !== browser)
      .map((b) => ({ browser: b, name: BROWSER_NAMES[b], href: STORE_LINKS[b] })),
  };
}

/**
 * The live demo: the real app, built from the winstart repo with
 * `npm run build:demo` and copied into src/assets/startdesk/demo/.
 * Each preset id must match one in winstart's src/demo/presets.ts.
 */
export const DEMO_URL = 'assets/startdesk/demo/index.html';

/**
 * The demo's desks. `tone` is the median color of the desk's still (its
 * Wallpaper at its brightness): the view shows it while a desk opens, the way
 * a fresh StartDesk new tab shows its backdrop color before the desk fades in.
 */
export const DEMO_PRESETS = [
  { id: 'joe', name: "Joe's desktop", tone: '#0b0813' },
  { id: 'developer', name: 'Developer', tone: '#06120b' },
  { id: 'aesthetic', name: 'Aesthetic', tone: '#ae7683' },
  { id: 'student', name: 'Student', tone: '#516595' },
  { id: 'work', name: 'Work', tone: '#13181f' },
] as const;

export type DemoPresetId = (typeof DEMO_PRESETS)[number]['id'];

/**
 * Stills of the demo presets, made from the demo build with Playwright.
 * `frames` are exactly the demo window's view (1920x975, a 1080p screen less
 * the frame's tab strip and toolbar), so a still and the live demo line up;
 * the rest are 16:10.
 */
export const SHOTS = {
  frames: {
    joe: 'assets/startdesk/shots/frame-joe.webp',
    developer: 'assets/startdesk/shots/frame-developer.webp',
    aesthetic: 'assets/startdesk/shots/frame-aesthetic.webp',
    student: 'assets/startdesk/shots/frame-student.webp',
    work: 'assets/startdesk/shots/frame-work.webp',
  } satisfies Record<DemoPresetId, string>,
  desk: 'assets/startdesk/shots/desk-joe-960.webp',
  thumbs: {
    joe: 'assets/startdesk/shots/thumb-joe.webp',
    joe2: 'assets/startdesk/shots/thumb-joe-2.webp',
    joe3: 'assets/startdesk/shots/thumb-joe-3.webp',
    developer: 'assets/startdesk/shots/thumb-developer.webp',
    student: 'assets/startdesk/shots/thumb-student.webp',
  },
  looks: [
    { src: 'assets/startdesk/shots/desk-joe-960.webp', wallpaper: 'Topo dusk', mode: 'Dark' },
    { src: 'assets/startdesk/shots/look-blush-light.webp', wallpaper: 'Topo blush', mode: 'Light' },
    { src: 'assets/startdesk/shots/look-sky-light.webp', wallpaper: 'Topo sky', mode: 'Light' },
    { src: 'assets/startdesk/shots/look-terminal-dark.webp', wallpaper: 'Topo terminal', mode: 'Dark' },
  ],
};

/** Matches the Welcome message's checklist in the app (winstart #119). */
export const ONBOARDING_STEPS = [
  'Add your first Card',
  'Move a Card',
  'Make a Folder',
  'Change your backdrop',
  'Make a second Desktop',
  'See every keyboard shortcut',
];

export const SMALL_FEATURES = [
  {
    icon: 'keyboard',
    title: 'Keyboard support',
    text: 'Arrow keys, Enter, copy, paste, Undo. Press ? for the full list.',
  },
  {
    icon: 'bin',
    title: 'Recycle Bin',
    text: 'Deleted something? Restore it, or empty the bin when you are sure.',
  },
  {
    icon: 'backup',
    title: 'Backup and Restore',
    text: 'Copy your Desktops, Cards and Settings, and bring them to a new computer.',
  },
  {
    icon: 'user-off',
    title: 'No account',
    text: 'No sign-up, no sync server. Your desktop lives in your browser.',
  },
];

export const FREE_INCLUDES = [
  { title: 'Nine Desktops', text: 'Name them, fill them, switch with the number keys.' },
  { title: 'Folders and tab groups', text: 'Folders that open as real, colored browser tab groups.' },
  { title: 'Wallpapers and Slideshows', text: 'Any picture or picture link, or a rotating set.' },
  { title: '300,000+ icons', text: 'Open-source icons for every Card, or upload your own.' },
  { title: 'Backup, Restore and Undo', text: 'A Recycle Bin and Undo for every change.' },
];

/** What the Supporter Pack adds. */
export const SUPPORTER_PERKS = [
  { title: 'Your own topo wallpapers', text: 'Roll maps in any colors you like, and keep your favorites in 4K.' },
  { title: 'Icon colors', text: 'Recolor StartDesk’s own icons, your Folders and the icon on its tab.' },
  { title: 'No more asking', text: 'The window that asks for support is gone for good.' },
];

export const FAQS = [
  {
    q: 'Does it slow down my browser?',
    a: 'It loads when you open a new tab, straight from your browser’s own storage. The only other part is the right-click menu, which sleeps until you use it.',
  },
  {
    q: 'Where is my data stored?',
    a: 'In your browser, on your computer. There’s no account. Use Backup to move it.',
  },
  { q: 'Can I use it in Firefox?', a: 'Yes, and in Edge and Chrome.' },
  {
    q: 'Can I go back to the normal new tab?',
    a: 'Remove or turn off the extension and your browser’s own new tab comes back.',
  },
];
