import { JOE, Page, WEBSITE, siteUrl } from '../page-head';

/**
 * Everything on the janton.dev homepage that reads as copy or data: the
 * projects, the BizzyCar story (from Joe's 2026 self-assessment), the about
 * blurbs and his links. Layout lives in the templates.
 *
 * Kept off the page on purpose: review ratings, teammates' and customers'
 * names, internal repo names and business projections.
 */

export type LinkIcon = 'arrow' | 'github' | 'codepen' | 'chrome' | 'linkedin' | 'bluesky';

export type ProjectLink = {
  label: string;
  href: string;
  icon: LinkIcon;
  /** The janton.dev card's Visit link: a little 🤔 for visiting the page you're already on. */
  self?: boolean;
};

export type Project = {
  id: 'topomap' | 'redirect' | 'jantondev';
  name: string;
  text: string;
  tags: string[];
  links: ProjectLink[];
};

/** The project in the window that rises over the hero. */
export const FEATURED = {
  name: 'StartDesk',
  text: 'A browser extension that turns every new tab into a desktop you arrange yourself: your links as shortcuts on a grid, Folders that open as tab groups, multiple Desktops and your own wallpaper.',
  tags: ['Browser extension', 'TypeScript', 'Chrome', 'Edge', 'Firefox'],
  /** One of the StartDesk page's demo stills, 1920x975. */
  still: 'assets/startdesk/shots/frame-everyday.webp',
  stillAlt: 'A StartDesk new tab: shortcuts arranged around a topographic wallpaper.',
};

export const PROJECTS: Project[] = [
  {
    id: 'topomap',
    name: 'TopoMap',
    text: 'An animated topographic map, drawn on a canvas in vanilla JavaScript. Perlin noise in, contour lines out, every frame.',
    tags: ['Canvas', 'TypeScript', 'Perlin noise', 'Marching squares'],
    links: [{ label: 'Live demo', href: 'https://codepen.io/josev1207/pen/ZEdEmgQ', icon: 'codepen' }],
  },
  {
    id: 'redirect',
    name: 'Custom New Tab Redirect',
    text: 'A fast, customizable Chrome extension for controlling your new tab. Point it at any web or local URL, with no white flash while it opens.',
    tags: ['Chrome extension', 'JavaScript', 'HTML', 'CSS'],
    links: [
      {
        label: 'Store',
        href: 'https://chromewebstore.google.com/detail/enchpgheklgoheigdolnfaljblljonkd?utm_source=item-share-cb',
        icon: 'chrome',
      },
      { label: 'Code', href: 'https://github.com/jantongiovanni/custom-new-tab-redirect', icon: 'github' },
    ],
  },
  {
    id: 'jantondev',
    name: 'janton.dev',
    text: 'My personal site, the one you’re on. Angular and TypeScript with WebGL topo backgrounds, self-hosted with Coolify on Hetzner.',
    tags: ['Angular', 'TypeScript', 'WebGL', 'SCSS', 'Coolify', 'Hetzner'],
    links: [
      { label: 'Visit', href: 'https://janton.dev', icon: 'arrow', self: true },
      { label: 'Code', href: 'https://github.com/jantongiovanni/janton-dev', icon: 'github' },
    ],
  },
];

export const BIZZYCAR_URL = 'https://bizzycar.com';

export type Role = {
  when: string;
  title: string;
  team: string;
  text: string;
  tags: string[];
  now?: boolean;
};

export const ROLES: Role[] = [
  {
    when: 'Jul 2026 – Now',
    title: 'Fullstack Engineer',
    team: 'Service Engine',
    now: true,
    text: 'I joined BizzyCar’s first pod to build Service Engine, our campaigns that bring dealerships service work beyond recalls. Now I work across the whole stack: the API and its Lambdas, the web apps, and the design system they share.',
    tags: ['Angular', 'Signals', 'TypeScript', 'Ruby', 'AWS Lambda', 'Cypress', 'CodeRabbit', 'Cursor', 'Claude', 'Lovable'],
  },
  {
    when: '2021 – 2026',
    title: 'Frontend Engineer',
    team: 'BizzyCar Hive',
    text: 'Built our customer-facing and internal web apps: the internal dialer, Message Center, Mobile Service Dispatcher, self-serve scheduling and public landing pages, then reporting, a VIN decoder and app-wide time zones. Lots of FullCalendar, Google Maps and Luxon, emails in SendGrid and MJML, tests in Jasmine and Cypress.',
    tags: ['Angular', 'TypeScript', 'SCSS', 'Luxon', 'Google Maps API', 'FullCalendar', 'SendGrid', 'MJML', 'Jasmine', 'Cypress'],
  },
  {
    when: '2021 – 2023',
    title: 'Mobile App Developer',
    team: 'BizzyCar Driver App',
    text: 'Led development of our React Native app for drivers and mobile service technicians to manage, navigate to and work their appointments: Mapbox navigation, a multi-point inspection tool, native bridges and permissions, app store releases, and upgrades across several major versions.',
    tags: ['React Native', 'TypeScript', 'iOS', 'Android', 'Swift', 'Kotlin', 'Redux', 'Mapbox'],
  },
];

/** 2026 in numbers, from Joe's self-assessment. */
export const YEAR = {
  merged: 141,
  repos: 7,
  reviewed: 272,
  tickets: 115,
};

/**
 * Merged PRs before and after joining the Service Engine pod in July. Every
 * API and Lambda PR came after (the first API merge was July 31).
 */
export const PR_SPLIT = [
  { period: 'Jan – Jun', role: 'Frontend', front: 69, back: 0 },
  { period: 'Jul – Dec', role: 'Service Engine pod', front: 50, back: 22 },
];

export const ABOUT = [
  {
    title: 'Tech',
    text: 'Angular and TypeScript are home base, and I’ve always loved working on mobile with React Native. These days I write the APIs behind my UIs too. I love CSS and the small details, and being in the mix from planning and design through review.',
  },
  {
    title: 'Life',
    text: 'I’m a husband, a dad since March 2025 👶, and we have two cats, Honey and Clover. We’re near Seattle and get outside as much as we can: camping, hiking, paddle boarding and exploring the PNW.',
  },
  {
    title: 'Now',
    text: 'Shipping Service Engine features at BizzyCar, working on StartDesk when I can.',
  },
];

export const SOCIALS: { name: string; href: string; icon: LinkIcon }[] = [
  { name: 'Bluesky', href: 'https://bsky.app/profile/janton.dev', icon: 'bluesky' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/joe-antongiovanni/', icon: 'linkedin' },
  { name: 'GitHub', href: 'https://github.com/jantongiovanni', icon: 'github' },
];

export const HOME_PAGE: Page = {
  path: '/',
  title: 'Joe Antongiovanni · Fullstack engineer near Seattle',
  description:
    'Hey, I’m Joe, a fullstack engineer near Seattle. My projects, like StartDesk and TopoMap, my work at BizzyCar, and a bit about me.',
  share: {
    image: '/assets/share/janton-dev.jpg',
    alt: 'Hey, I’m Joe. Nice to meet ya! Fullstack engineer near Seattle, over a topographic map.',
  },
  facts: [
    WEBSITE,
    {
      '@type': 'ProfilePage',
      '@id': siteUrl('/'),
      url: siteUrl('/'),
      isPartOf: { '@id': WEBSITE['@id'] },
      mainEntity: {
        ...JOE,
        jobTitle: ROLES[0].title,
        worksFor: { '@type': 'Organization', name: 'BizzyCar', url: BIZZYCAR_URL },
        sameAs: SOCIALS.map(({ href }) => href),
      },
    },
  ],
};
