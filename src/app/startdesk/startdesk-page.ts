import { JOE, Page, WEBSITE, siteUrl } from '../page-head';
import { FREE_INCLUDES, SHOTS, STORE_LINKS } from './startdesk-content';

/** What a link to any of the StartDesk pages shows. */
export const SHARE: Page['share'] = {
  image: '/assets/share/startdesk.jpg',
  alt: 'StartDesk: Give your browser its own desktop. A browser window full of shortcuts, arranged over a topographic wallpaper.',
};

const ADDRESS = siteUrl('/startdesk/');
const DESCRIPTION =
  'StartDesk is a free browser extension that replaces your new tab with a desktop you arrange yourself: shortcuts, Folders, wallpapers and multiple Desktops.';
/** A picture of the app without words over it, which Google asks for, unlike the one in shared links. */
const PICTURE = siteUrl(`/${SHOTS.frames.everyday}`);
const STORES = Object.values(STORE_LINKS).filter((link) => link !== null);

export const START_PAGE: Page = {
  path: '/startdesk/',
  // Its name in the stores, then the browsers.
  title: 'StartDesk: Desktop New Tab Page for Chrome, Edge and Firefox',
  description: DESCRIPTION,
  share: SHARE,
  facts: [
    WEBSITE,
    {
      '@type': 'WebPage',
      '@id': ADDRESS,
      url: ADDRESS,
      isPartOf: { '@id': WEBSITE['@id'] },
      primaryImageOfPage: PICTURE,
      mainEntity: { '@id': `${ADDRESS}#app` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${ADDRESS}#app`,
      name: 'StartDesk',
      url: ADDRESS,
      description: DESCRIPTION,
      image: PICTURE,
      applicationCategory: 'BrowserApplication',
      operatingSystem: 'Windows, macOS, Linux',
      softwareRequirements: 'Chrome, Edge or Firefox',
      featureList: FREE_INCLUDES.map(({ title, text }) => `${title}: ${text}`),
      installUrl: STORES.length ? STORES : undefined,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      author: JOE,
    },
  ],
};
