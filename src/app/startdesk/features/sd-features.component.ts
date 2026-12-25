import { NgTemplateOutlet } from '@angular/common';
import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewEncapsulation } from '@angular/core';
import { SHOTS, SMALL_FEATURES, isApplePlatform } from '../startdesk-content';
import { TopoGlDirective } from '../topo-gl.directive';
import { GLYPHS } from './glyphs';
import { SdSearchVisualComponent } from './sd-search-visual.component';
import { SdSwitcherVisualComponent } from './sd-switcher-visual.component';

type DeskCard = { glyph: string; label: string; col: number; row: number; color: string; moves?: boolean };

/**
 * The feature grid, modeled on aidesigner's: a stat block, a before and after,
 * eight feature cells with small animated visuals, and a row of four tiles.
 */
@Component({
  selector: 'sd-features',
  standalone: true,
  imports: [NgTemplateOutlet, TopoGlDirective, SdSearchVisualComponent, SdSwitcherVisualComponent],
  templateUrl: './sd-features.component.html',
  styleUrl: './sd-features.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdFeaturesComponent implements AfterViewInit, OnDestroy {
  readonly glyphs = GLYPHS;
  readonly shots = SHOTS;
  readonly small = SMALL_FEATURES;
  readonly apple = isApplePlatform(navigator.platform);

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

  /** "A wallpaper for every Desktop": the fan of Desktops, back to front. */
  readonly fan = [
    { src: SHOTS.thumbs.weekend, name: 'Weekend', key: '6', wallpaper: 'Ember', x: -214, y: 96, r: -8, z: 1 },
    { src: SHOTS.thumbs.student, name: 'Student', key: '4', wallpaper: 'Tide', x: 214, y: 96, r: 8, z: 1 },
    { src: SHOTS.thumbs.developer, name: 'Developer', key: '2', wallpaper: 'Terminal', x: -112, y: 48, r: -4, z: 2 },
    { src: SHOTS.thumbs.aesthetic, name: 'Aesthetic', key: '3', wallpaper: 'Rose', x: 112, y: 48, r: 4, z: 2 },
    { src: SHOTS.thumbs.joe, name: "Joe's desktop", key: '1', wallpaper: 'Dusk', x: 0, y: 8, r: 0, z: 3, active: true },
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
