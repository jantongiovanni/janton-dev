import { TourActions, TourRect, TourScene } from './sd-tour';

/**
 * The guided tour of Joe's desktop, as Joe approved it (Dec 16): seven
 * scenes, about a minute, then a rest and a fresh desk. Scenes find things
 * by name, so a scene the visitor has changed things under is skipped.
 */

/** The everyday tools along the bottom of Joe's desktop, left to right. */
const TOOLS = ['VS Code', 'Docker', 'Cloudflare', 'Discord'] as const;
const FOLDER = 'Dev tools';

/** How far apart neighboring Tiles are, across and down. */
function tilePitch(t: TourActions): { x: number; y: number } {
  const first = t.find({ tile: [0, 0] });
  const right = t.find({ tile: [1, 0] });
  const below = t.find({ tile: [0, 1] });
  if (!first || !right || !below) throw new Error('No Tiles on screen');
  return { x: right.left - first.left, y: below.top - first.top };
}

function overlaps(a: TourRect, b: TourRect): boolean {
  return a.left < b.left + b.width && b.left < a.left + a.width && a.top < b.top + b.height && b.top < a.top + a.height;
}

/**
 * Box-selects the tools: from the empty Tile up and left of the first to the
 * bottom right of the last one's own Tile, so a Card beside it stays out.
 */
async function selectTools(t: TourActions): Promise<void> {
  const pitch = tilePitch(t);
  await t.boxSelect(
    { of: { card: TOOLS[0] }, dx: -0.75 * pitch.x, dy: -0.8 * pitch.y },
    { of: { card: TOOLS[TOOLS.length - 1] }, dx: 0.4 * pitch.x, dy: 0.55 * pitch.y },
  );
}

export const JOE_TOUR: readonly TourScene[] = [
  {
    // Cards open pages, here as tabs up top.
    name: 'Open a Card',
    async run(t) {
      await t.rest(300);
      await t.click({ card: 'YouTube' });
      await t.rest(1700);
    },
  },
  {
    // Box select, and moving several Cards at once.
    name: 'Select and move Cards',
    async run(t) {
      await selectTools(t);
      await t.rest(400);
      // VS Code leads the four into the open middle of the desktop.
      await t.drag({ card: TOOLS[0] }, { tile: [8, 4] });
      await t.rest(700);
    },
  },
  {
    // The right-click menu, New › Folder, renaming in place, filing Cards and the Folder window.
    name: 'Make a Folder',
    async run(t) {
      // The empty Tile just right of the four.
      await t.rightClick({ of: { card: TOOLS[TOOLS.length - 1] }, dx: tilePitch(t).x });
      await t.rest(350);
      await t.moveTo({ menu: 'New' });
      await t.rest(450);
      // Into the submenu along New's own row, then down to Folder, as a hand would.
      await t.moveTo({ of: { menu: 'New' }, fx: 1, dx: 36 });
      await t.click({ menu: 'Folder' });
      await t.rest(600);
      await t.type(FOLDER);
      await t.rest(250);
      await t.press({ key: 'Enter', code: 'Enter', quiet: true });
      await t.rest(500);
      if (!TOOLS.every((name) => t.isSelected(name))) {
        await selectTools(t);
        await t.rest(300);
      }
      if (!(await t.drag({ card: TOOLS[TOOLS.length - 1] }, { card: FOLDER }))) {
        throw new Error(`The Cards didn't go into ${FOLDER}`);
      }
      await t.rest(700);
      await t.click({ card: FOLDER });
      await t.waitFor({ window: FOLDER });
      await t.rest(1600);
      await t.click({ window: FOLDER, close: true });
      await t.rest(500);
    },
  },
  {
    // A Tab Group Folder opens as a real, colored tab group.
    name: 'Open a tab group',
    async run(t) {
      await t.rightClick({ card: 'Morning' });
      await t.rest(450);
      await t.click({ menu: 'Open Group' });
      await t.rest(1800);
    },
  },
  {
    // Wallpapers, and Light or Dark.
    name: 'Make it yours in Settings',
    async run(t) {
      await t.click({ card: 'Settings' });
      await t.waitFor({ window: 'Settings' });
      await t.rest(500);
      await t.scrollTo({ wallpaper: 'topo-sky' });
      await t.click({ wallpaper: 'topo-sky' });
      await t.rest(1000);
      await t.scrollTo({ uiMode: 'light' });
      await t.click({ uiMode: 'light' });
      await t.rest(1200);
      await t.click({ window: 'Settings', close: true });
      await t.rest(500);
    },
  },
  {
    // Browser Folders, and dragging an open tab in as a Card.
    name: 'Bring in an open tab',
    async run(t) {
      await t.click({ card: 'Open Tabs' });
      const box = await t.waitFor({ window: 'Open Tabs' });
      await t.rest(600);
      // An empty Tile on the right that the window doesn't cover.
      const spots = [[17, 4], [16, 4], [17, 3], [16, 3], [17, 5], [15, 4]] as const;
      const spot = spots.find((tile) => {
        const rect = t.find({ tile });
        return rect && !overlaps(rect, box);
      });
      if (!spot) throw new Error('No free Tile beside the window');
      await t.drag({ row: 'StartDesk' }, { tile: spot });
      await t.rest(900);
      await t.click({ window: 'Open Tabs', close: true });
      await t.rest(500);
    },
  },
  {
    // The Recycle Bin, and Undo.
    name: 'Delete and Undo',
    async run(t) {
      await t.drag({ card: 'Amazon' }, { card: 'Recycle Bin' });
      await t.rest(900);
      await t.press({ key: 'z', code: 'KeyZ', mod: true });
      await t.rest(1400);
    },
  },
];
