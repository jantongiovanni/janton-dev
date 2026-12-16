/**
 * Everything on the janton.dev homepage that reads as copy or data: the
 * projects, the BizzyCar story (from Joe's 2026 self-assessment), the about
 * blurbs and his links. Layout lives in the templates.
 *
 * Kept off the page on purpose: review ratings, teammates' and customers'
 * names, internal repo names and business projections.
 */

export const DESCRIPTION =
  'Hey, I’m Joe, a fullstack engineer near Seattle. My projects, like StartDesk and TopoMap, my work at BizzyCar, and a bit about me.';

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
  text: 'A browser extension that turns every new tab into a desktop you arrange yourself: your links as Cards on a grid, Folders that open as tab groups, nine Desktops and your own wallpaper.',
  tags: ['Browser extension', 'TypeScript', 'Chrome', 'Edge', 'Firefox'],
  /** One of the StartDesk page's demo stills, 1920x975. */
  still: 'assets/startdesk/shots/frame-joe.webp',
};

export const PROJECTS: Project[] = [
  {
    id: 'topomap',
    name: 'TopoMap',
    text: 'The web’s only vanilla JavaScript canvas implementation of the popular topographic map view. Perlin noise in, contour lines out, every frame.',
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
    text: 'I joined BizzyCar’s first pod to build Service Engine, our campaigns that bring dealerships service work beyond recalls. I ship features end to end now: the API and its Lambdas, the web apps, and the design system they share.',
    // TODO(joe): add the API's language and framework.
    tags: ['Angular', 'Signals', 'TypeScript', 'AWS Lambda', 'Cypress', 'CodeRabbit', 'Cursor'],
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
    title: 'Mobile lead',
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

/** The June test coverage push on the main web app, in percent. */
export const COVERAGE = [
  { name: 'Statements', before: 80.57, after: 96.48 },
  { name: 'Lines', before: 80.82, after: 96.58 },
  { name: 'Functions', before: 80.88, after: 95.56 },
  { name: 'Branches', before: 73.05, after: 86.06 },
];

/** The State Inspections & Emissions campaign, as the pieces Joe built. */
export const CAMPAIGN_STEPS = [
  'Campaign type',
  'Op code config',
  'CSV upload',
  'Inbox pipeline',
  'Dialer inbox',
  'Tested end to end, staging to prod',
];

export const WORK_TILES = [
  {
    icon: 'blocks',
    title: 'Hive Design System',
    text: 'Button, icon button and stepper components, data table work and a sticky footer row, each documented on the system’s own site.',
  },
  {
    icon: 'spark',
    title: 'AI tooling champion',
    text: 'Rolled out CodeRabbit across our web repos, wrote the best-practices doc our AI tools read, and built Angular refactor skills.',
  },
  {
    icon: 'wrench',
    title: 'Production fixes',
    text: 'Rebuilt dealer discovery when outreach skipped stores, then recovered a failed production run by hand so it still launched on time.',
  },
  {
    icon: 'pin',
    title: 'Hack day: VIN-Point',
    text: 'A map of every VIN near a dealership, color-coded by value, with clustering and filters. Demo-ready in one day.',
  },
];

export const ABOUT = [
  {
    title: 'Tech',
    text: 'Angular (with TypeScript) or vanilla JS are my go-tos, and since July I’ve been writing the APIs and Lambdas behind my UIs too. I have good experience with React Native, though I’m a bit out of practice 😄 I love CSS (and SCSS), and being in the mix across the full process: planning, design, implementation, testing, review, and of course, iteration.',
  },
  {
    title: 'Life',
    text: 'I’m a husband and a new dad (as of March 2025 👶), and we have two cats, Honey and Clover. I’m based near Seattle and love getting outside with my family: camping, hiking, paddle boarding, or just exploring the PNW. Go Kraken, go Mariners!',
  },
  {
    title: 'Now',
    text: 'Shipping Service Engine features at BizzyCar, getting StartDesk ready to launch, and going deeper on the API, my big focus for 2027. Also still trying to be an all around pretty alright guy to work with, or so I hope 😉',
  },
];

export const SOCIALS: { name: string; href: string; icon: LinkIcon }[] = [
  { name: 'Bluesky', href: 'https://bsky.app/profile/janton.dev', icon: 'bluesky' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/joe-antongiovanni/', icon: 'linkedin' },
  { name: 'GitHub', href: 'https://github.com/jantongiovanni', icon: 'github' },
];
