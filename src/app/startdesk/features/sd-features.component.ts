import { NgTemplateOutlet } from '@angular/common';
import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewEncapsulation } from '@angular/core';
import { SHOTS, SMALL_FEATURES } from '../startdesk-content';
import { TopoGlDirective } from '../topo-gl.directive';

/** Simple line glyphs for the mock Cards and icons in the feature visuals. */
export const GLYPHS: Record<string, string> = {
  mail: 'M4.5 7h15v10h-15z M4.5 7.5l7.5 5.5 7.5-5.5',
  calendar: 'M5 7h14v12H5z M5 11h14 M9 5v4 M15 5v4',
  code: 'M9.5 8l-4 4 4 4 M14.5 8l4 4-4 4',
  doc: 'M7 4h7l4 4v12H7z M14 4v4h4 M10 13h5 M10 16h5',
  chart: 'M6 18v-6 M12 18V7 M18 18v-9',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  chat: 'M5 6h14v9h-8l-4 3v-3H5z',
  news: 'M5 6h11v12H5z M16 9h3v9h-3 M8 9h5 M8 12h5 M8 15h3',
  folder: 'M4 7h6l2 2h8v9H4z',
  music: 'M10 17V6.5l8-2v10.5 M10 17a2 2 0 1 1-4 0a2 2 0 0 1 4 0 M18 15a2 2 0 1 1-4 0a2 2 0 0 1 4 0',
  play: 'M9.5 7.5v9l7-4.5z',
  cart: 'M4 5h2.5l2 10h9.5l1.5-7H8 M10 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01',
  globe: 'M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16 M4 12h16 M12 4c2.6 2.4 2.6 13.6 0 16 M12 4c-2.6 2.4-2.6 13.6 0 16',
  photo: 'M4.5 6h15v12h-15z M4.5 15l4-4 4 4 3-3 4 4 M15 9.5a1 1 0 1 0 0 .01',
  keyboard: 'M3.5 7h17v10h-17z M7 10h.01 M10 10h.01 M13 10h.01 M16 10h.01 M8 14h8',
  bin: 'M5 7h14 M9 7V5h6v2 M7 7l1 12h8l1-12 M10.5 10.5v5 M13.5 10.5v5',
  backup: 'M12 4v10 M8 10l4 4 4-4 M5 15v4h14v-4',
  'user-off': 'M12 12a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7 M5 20c.8-3.5 3.6-5.5 7-5.5c1.6 0 3.1.4 4.3 1.2 M4 4l16 16',
  pin: 'M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z M12 9.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3',
  plus: 'M12 5v14 M5 12h14',
  tabs: 'M3.5 8h17v11h-17z M3.5 8V5.5h6V8 M9.5 8V5.5h5V8',
  clock: 'M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16 M12 8v4l3 2',
  bookmark: 'M7 4h10v16l-5-4-5 4z',
};

type DeskCard = { glyph: string; label: string; col: number; row: number; color: string; moves?: boolean };

/**
 * The feature grid, modeled on aidesigner's: a stat block, a before and after,
 * six feature cells with small animated visuals, and a row of four tiles.
 */
@Component({
  selector: 'sd-features',
  standalone: true,
  imports: [NgTemplateOutlet, TopoGlDirective],
  templateUrl: './sd-features.component.html',
  styleUrl: './sd-features.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdFeaturesComponent implements AfterViewInit, OnDestroy {
  readonly glyphs = GLYPHS;
  readonly shots = SHOTS;
  readonly small = SMALL_FEATURES;

  /** "Put it where your hand expects it": a row of four slides to the left edge. */
  readonly deskCards: DeskCard[] = [
    { glyph: 'mail', label: 'Mail', col: 0, row: 0, color: '#3b6cf6' },
    { glyph: 'calendar', label: 'Calendar', col: 1, row: 0, color: '#e5484d' },
    { glyph: 'chat', label: 'Chat', col: 6, row: 0, color: '#8b5cf6' },
    { glyph: 'news', label: 'News', col: 7, row: 0, color: '#64748b' },
    { glyph: 'code', label: 'Code', col: 4, row: 1, color: '#22a35a', moves: true },
    { glyph: 'doc', label: 'Docs', col: 5, row: 1, color: '#2f86ea', moves: true },
    { glyph: 'chart', label: 'Sheets', col: 6, row: 1, color: '#1fa55a', moves: true },
    { glyph: 'check', label: 'Tasks', col: 7, row: 1, color: '#f59e0b', moves: true },
    { glyph: 'cart', label: 'Shop', col: 7, row: 2, color: '#f97316' },
    { glyph: 'folder', label: 'Projects', col: 0, row: 3, color: '#4f7df5' },
    { glyph: 'music', label: 'Music', col: 6, row: 3, color: '#ec4899' },
    { glyph: 'play', label: 'Video', col: 7, row: 3, color: '#ef4444' },
  ];

  /** "Nine Desktops, one keypress": the fan of Desktops, back to front. */
  readonly desks = [
    { src: SHOTS.thumbs.developer, name: 'Code', key: '4', x: -214, y: 96, r: -8, z: 1 },
    { src: SHOTS.thumbs.student, name: 'School', key: '5', x: 214, y: 96, r: 8, z: 1 },
    { src: SHOTS.thumbs.joe2, name: 'Weekend', key: '2', x: -112, y: 48, r: -4, z: 2 },
    { src: SHOTS.thumbs.joe3, name: 'Side project', key: '3', x: 112, y: 48, r: 4, z: 2 },
    { src: SHOTS.thumbs.joe, name: 'Desktop', key: '1', x: 0, y: 8, r: 0, z: 3, active: true },
  ];

  /** "Folders that open as tab groups": the Morning folder's Cards. */
  readonly morning = [
    { glyph: 'mail', label: 'Inbox', color: '#3b6cf6' },
    { glyph: 'calendar', label: 'Calendar', color: '#e5484d' },
    { glyph: 'chat', label: 'Team chat', color: '#8b5cf6' },
    { glyph: 'check', label: 'Tasks', color: '#f59e0b' },
    { glyph: 'news', label: 'News', color: '#64748b' },
  ];

  /** "Bring in what's already open": rows from the Open Tabs folder. */
  readonly openTabs = [
    { glyph: 'play', title: 'Topographic map, explained', url: 'youtube.com', color: '#ef4444', added: true },
    { glyph: 'code', title: 'Pull requests', url: 'github.com', color: '#22a35a' },
    { glyph: 'doc', title: 'Trip plan', url: 'docs.google.com', color: '#2f86ea' },
    { glyph: 'cart', title: 'Desk lamp, brass', url: 'etsy.com', color: '#f97316' },
  ];

  readonly iconKinds = ['Brands', 'Apps', 'Emoji', 'Line icons'];

  private observer?: IntersectionObserver;

  constructor(
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
  ) {}

  /** Loops only run while their cell is on screen. */
  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) entry.target.classList.toggle('is-playing', entry.isIntersecting);
        },
        { rootMargin: '80px 0px' },
      );
      this.host.nativeElement.querySelectorAll('.sd-anim').forEach((el) => this.observer?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
