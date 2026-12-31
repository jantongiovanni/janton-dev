/**
 * Everything on janton.dev/startdesk that is likely to change before launch:
 * store links, the demo's Desktops and the copy lists. Headline copy lives in the
 * templates next to its layout.
 */

export type Browser = 'chrome' | 'edge' | 'firefox';

// TODO(launch): each store's listing URL, once the listing is approved. While a
// store has none, its buttons show the demo and the page says it is pending approval.
// While Firefox has none, the page also takes email addresses, to tell when it's ready.
export const STORE_LINKS: Record<Browser, string | null> = {
  chrome:
    'https://chromewebstore.google.com/detail/startdesk-desktop-new-tab/khjekmghacakfgmcnpfdoclmodimdhoh',
  edge: 'https://microsoftedge.microsoft.com/addons/detail/alfgfdigopgfcobedjgjjodlgcmgfjhm',
  firefox: null,
};

/** Where to write about StartDesk or a Supporter Pack. Creem asks for one on the page. */
export const SUPPORT_EMAIL = 'joeantongiovanni@gmail.com';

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
  /** The visitor's store, or null while StartDesk isn't in it. */
  href: string | null;
  /** The other browsers whose store has StartDesk, for "Also for ..." lines. */
  others: { browser: Browser; name: string; href: string }[];
  /** The browsers whose store doesn't have it yet, as in "Edge and Firefox"; null when all do. */
  soon: string | null;
  /**
   * How the page offers an email once StartDesk is ready for Firefox: a form in the install button's
   * place for visitors in Firefox, an "Add to Firefox" button that opens it for the rest, and null
   * when it is ready.
   */
  notify: 'form' | 'button' | null;
};

export function installTarget(browser: Browser, links = STORE_LINKS): InstallTarget {
  const all: Browser[] = ['chrome', 'edge', 'firefox'];
  const soon = all.filter((b) => !links[b]).map((b) => BROWSER_NAMES[b]);
  return {
    browser,
    name: BROWSER_NAMES[browser],
    href: links[browser],
    others: all.flatMap((b) => {
      const href = links[b];
      return b !== browser && href ? [{ browser: b, name: BROWSER_NAMES[b], href }] : [];
    }),
    soon: soon.length ? new Intl.ListFormat('en-GB', { type: 'conjunction' }).format(soon) : null,
    notify: links.firefox ? null : browser === 'firefox' ? 'form' : 'button',
  };
}

/**
 * The live demo: the real app, built from the winstart repo with
 * `npm run build:demo` and copied into src/assets/startdesk/demo/.
 */
export const DEMO_URL = 'assets/startdesk/demo/index.html';

/**
 * The recorded tour of the demo that phones play: 864x1080, someone doing
 * everything on TRY_LISTS with each one's title and keys drawn in. Record it
 * again when the demo or the lists change.
 */
export const DEMO_TOUR = {
  video: 'assets/startdesk/tour/demo-tour.mp4',
  poster: 'assets/startdesk/tour/demo-tour.webp',
};

/**
 * The demo's Desktops, in the order its number keys switch to them. Each id
 * matches one in winstart's src/demo/presets.ts, which `?desktop=` opens on.
 * `tone` is the median color of the Desktop's still (its Wallpaper at its
 * brightness): the view shows it while a Desktop opens, the way a fresh
 * StartDesk new tab shows its backdrop color before its Cards fade in.
 */
export const DEMO_DESKTOPS = [
  { id: 'everyday', name: 'Everyday', tone: '#060409' },
  { id: 'developer', name: 'Developer', tone: '#020402' },
  { id: 'aesthetic', name: 'Aesthetic', tone: '#0a0407' },
  { id: 'student', name: 'Student', tone: '#02070a' },
  { id: 'work', name: 'Work', tone: '#07090d' },
  { id: 'weekend', name: 'Weekend', tone: '#0a0502' },
] as const;

export type DemoDesktopId = (typeof DEMO_DESKTOPS)[number]['id'];

/** What a visitor can try in the demo. The ids are the demo's own (winstart's src/demo/tries.ts). */
export type TryId =
  | 'move-card'
  | 'move-cards'
  | 'make-folder'
  | 'change-wallpaper'
  | 'undo-delete'
  | 'open-tab-group'
  | 'change-icon'
  | 'keep-tab'
  | 'switch-desktop'
  | 'search';

export type TryItem = {
  id: TryId;
  title: string;
  how: string;
  /** Its key, where it has one; `apple` is what a Mac calls it. */
  key?: { label: string; apple?: string };
};

export type TryList = { title: string; items: TryItem[] };

/**
 * The lists on either side of the demo: ideas, from the simplest to the more
 * advanced, to do in any order. The demo says when one has been done.
 */
export const TRY_LISTS: [TryList, TryList] = [
  {
    title: 'Start here',
    items: [
      {
        id: 'move-card',
        title: 'Move a shortcut',
        how: 'Drag one to any spot you like.',
      },
      {
        id: 'move-cards',
        title: 'Move a few at once',
        how: 'Drag a box around them first.',
      },
      {
        id: 'make-folder',
        title: 'Make a Folder',
        how: 'Right-click an empty spot, then drop shortcuts in.',
      },
      {
        id: 'change-wallpaper',
        title: 'Change a wallpaper',
        how: 'Pick another in Settings. Every Desktop can have its own.',
      },
      {
        id: 'undo-delete',
        title: 'Undo a delete',
        how: 'Delete one with the Delete key, a right-click or the Recycle Bin. Then undo, or restore it from the bin.',
        key: { label: 'Ctrl Z', apple: '⌘Z' },
      },
    ],
  },
  {
    title: 'Go further',
    items: [
      {
        id: 'open-tab-group',
        title: 'Open a tab group',
        how: 'Click the Morning Folder, then Open Group.',
      },
      {
        id: 'change-icon',
        title: 'Give a shortcut a new icon',
        how: 'Search over 300,000, pick one, then Save.',
      },
      {
        id: 'keep-tab',
        title: 'Keep a recently closed tab',
        how: 'Drag one from Recent to the desktop.',
      },
      {
        id: 'switch-desktop',
        title: 'Switch Desktops',
        how: 'Hold it, pick one, let go. Or just press 1 to 6.',
        key: { label: 'Alt', apple: '⌥' },
      },
      {
        id: 'search',
        title: 'Find anything',
        how: 'Every Desktop, plus your open tabs.',
        key: { label: 'Space' },
      },
    ],
  },
];

/** Whether this is an Apple platform, whose keys go by other names. */
export function isApplePlatform(platform: string): boolean {
  return /Mac|iPhone|iPad/.test(platform);
}

/**
 * Stills of the demo's Desktops, made from the demo build with Playwright.
 * `frames` are exactly the demo window's view (1920x975, a 1080p screen less
 * the frame's tab strip and toolbar), so a still and the live demo line up;
 * the rest are 16:10.
 */
export const SHOTS = {
  frames: {
    everyday: 'assets/startdesk/shots/frame-everyday.webp',
    developer: 'assets/startdesk/shots/frame-developer.webp',
    aesthetic: 'assets/startdesk/shots/frame-aesthetic.webp',
    student: 'assets/startdesk/shots/frame-student.webp',
    work: 'assets/startdesk/shots/frame-work.webp',
    weekend: 'assets/startdesk/shots/frame-weekend.webp',
  } satisfies Record<DemoDesktopId, string>,
  desk: 'assets/startdesk/shots/desk-everyday-960.webp',
  thumbs: {
    everyday: 'assets/startdesk/shots/thumb-everyday.webp',
    developer: 'assets/startdesk/shots/thumb-developer.webp',
    aesthetic: 'assets/startdesk/shots/thumb-aesthetic.webp',
    student: 'assets/startdesk/shots/thumb-student.webp',
    work: 'assets/startdesk/shots/thumb-work.webp',
    weekend: 'assets/startdesk/shots/thumb-weekend.webp',
  } satisfies Record<DemoDesktopId, string>,
  looks: [
    { src: 'assets/startdesk/shots/desk-everyday-960.webp', wallpaper: 'Topo dusk', mode: 'Dark' },
    { src: 'assets/startdesk/shots/look-rose-light.webp', wallpaper: 'Topo rose', mode: 'Light' },
    { src: 'assets/startdesk/shots/look-tide-light.webp', wallpaper: 'Topo tide', mode: 'Light' },
    { src: 'assets/startdesk/shots/look-terminal-dark.webp', wallpaper: 'Topo terminal', mode: 'Dark' },
  ],
};

/** Matches the Welcome message's checklist in the app (winstart's src/onboarding/steps.ts). */
export const ONBOARDING_STEPS = [
  'Add your first shortcut',
  'Bring in your bookmarks',
  'Move a shortcut',
  'Make a Folder',
  'Change your background',
  'Search for anything',
];

export const SMALL_FEATURES = [
  {
    icon: 'keyboard',
    title: 'Keyboard support',
    text: 'Search, switch, select, copy, undo. Press ? for the full list.',
  },
  {
    icon: 'bin',
    title: 'Recycle Bin',
    text: 'Deleted something? Restore it, or empty the bin when you are sure.',
  },
  {
    icon: 'backup',
    title: 'Backup and Restore',
    text: 'Copy your Desktops, shortcuts and Settings, and bring them to a new computer.',
  },
  {
    icon: 'user-off',
    title: 'No account',
    text: 'No sign-up or sign-in. Your desktop lives in your browser.',
  },
];

export const FREE_INCLUDES = [
  { title: 'Nine Desktops', text: 'Name them, fill them, see them all in the switcher.' },
  { title: 'Search', text: 'Every Desktop, your bookmarks and your open tabs.' },
  { title: 'Folders and tab groups', text: 'Folders that open as real, colored browser tab groups.' },
  { title: 'Wallpapers and Slideshows', text: 'One for each Desktop: a picture, a link or a rotating set.' },
  { title: '300,000+ icons', text: 'Open-source icons for every shortcut, or upload your own.' },
];

export const FAQS = [
  {
    q: 'What’s the easiest way to import my frequently used websites?',
    a: 'Drag them in. Open Bookmarks, Open Tabs or Recent in StartDesk and drag pages straight onto your desktop, or a whole bookmark folder at once. You can also right-click on any website and choose “Add to StartDesk.”',
  },
  {
    q: 'Does it slow down my browser?',
    a: 'No. StartDesk is plain JavaScript with no frameworks, and it loads from your computer, not a server. It’s optimized to open instantly on any computer, no matter how slow.',
  },
  {
    q: 'Where is my data stored?',
    a: 'In your browser, on your computer. There’s no account. Use Backup to move it.',
  },
  {
    q: 'Can I use it in Firefox?',
    a: STORE_LINKS.firefox
      ? 'Yes, and in Edge and Chrome.'
      : 'Soon. It’s pending approval, and you can leave your email on this page to hear when it’s ready. It’s out now for Chrome and Edge.',
  },
  {
    q: 'Can I go back to the normal new tab?',
    a: 'Remove or turn off the extension and your browser’s own new tab comes back.',
  },
  {
    q: 'What’s in the Supporter Pack?',
    a: 'For $6, once, you can use, save and download the topographic wallpapers you generate, change the color of the icons, and turn off the supporter window. Creem handles the payment and emails you a key. It’s not a subscription.',
  },
];
