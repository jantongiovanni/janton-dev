import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  NgZone,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DEMO_PRESETS, DEMO_URL, DemoPresetId, SHOTS } from '../startdesk-content';

/** A still of a preset laid over the view: it fades in over the old desk and out once the new one has painted. */
type Still = { key: number; id: DemoPresetId; shown: boolean };

/** Chrome's tab group colors in dark mode, by the names the demo sends. */
const GROUP_COLORS: Record<string, string> = {
  grey: '#dadce0',
  blue: '#8ab4f8',
  red: '#f28b82',
  yellow: '#fdd663',
  green: '#81c995',
  pink: '#ff8bcb',
  purple: '#d7aefb',
  cyan: '#78d9ec',
  orange: '#fcad70',
};

type TabGroup = { key: number; name: string; color: string };

/** A pretend tab for a page the demo would have opened. */
type SiteTab = {
  id: number;
  url: string;
  host: string;
  /** The rest of the address after the host, as the omnibox shows it. */
  path: string;
  title: string;
  icon: string | null;
  group: TabGroup | null;
};

/** What sits in the tab strip after the desks: a group's label, or a tab. */
type StripItem = { key: string; group: TabGroup | null; tab: SiteTab | null };

type Toast = { tab: SiteTab; title: string; text: string };

/** Fade lengths; the CSS transitions on .sd-still match them. */
const FADE_IN_MS = 260;
const FADE_OUT_MS = 420;
const TOAST_MS = 4000;
/** How long the toast stays once the pointer or focus leaves it. */
const TOAST_LINGER_MS = 1600;
/** Most pretend tabs open at once; the oldest close to make room. */
const MAX_SITE_TABS = 6;

/**
 * The demo window: a browser whose first tabs are the demo's desks. On a
 * computer the view is the live app; a desk switch fades a still of the new
 * desk over the old one, loads the new desk beneath it, then fades the still
 * away once the new desk has painted. A link the demo opens becomes a pretend
 * tab here, so visitors stay on the page. Phones only get the stills.
 */
@Component({
  selector: 'sd-browser',
  standalone: true,
  templateUrl: './sd-browser.component.html',
  styleUrl: './sd-browser.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdBrowserComponent implements OnInit, OnChanges, OnDestroy {
  /** The desk to show; switching it fades to the new desk. */
  @Input({ required: true }) preset!: DemoPresetId;
  /** Whether to run the live demo (big screens with a mouse) or only show stills. */
  @Input() live = false;
  /** A desk tab was picked. */
  @Output() choose = new EventEmitter<DemoPresetId>();

  @ViewChild('frame') private frameRef?: ElementRef<HTMLIFrameElement>;

  readonly presets = DEMO_PRESETS;
  readonly frames = SHOTS.frames;

  src: SafeResourceUrl | null = null;
  stills: Still[] = [];
  strip: StripItem[] = [];
  /** The pretend tab on show, or null for the desk. */
  site: SiteTab | null = null;
  toast: Toast | null = null;
  /** The tab that just opened, or was asked for again, glows for a moment. */
  flashId = -1;

  private stillKey = 0;
  private loadSeq = 0;
  /** True from a desk switch until its desk starts loading beneath the still. */
  private switching = false;
  private nextId = 1;
  private timers = new Set<number>();
  private toastTimer = 0;

  constructor(
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    if (this.stills.length === 0) this.coverWithStill();
    this.zone.runOutsideAngular(() => window.addEventListener('message', this.onMessage));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['preset'] && !changes['preset'].firstChange) {
      this.site = null;
      this.fadeTo(this.preset);
    }
    if (changes['live']) {
      this.setLive(this.live);
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('message', this.onMessage);
    this.timers.forEach((timer) => clearTimeout(timer));
    clearTimeout(this.toastTimer);
  }

  get presetName(): string {
    return this.presets.find((p) => p.id === this.preset)?.name ?? '';
  }

  get demoHref(): string {
    return `${DEMO_URL}?preset=${this.preset}`;
  }

  altFor(id: DemoPresetId): string {
    const name = this.presets.find((p) => p.id === id)?.name ?? '';
    return `A StartDesk new tab, ${name}: Cards arranged around a topographic wallpaper.`;
  }

  /** A desk tab: the desk on show comes back to the front; another one fades in. */
  pickDesk(id: DemoPresetId): void {
    this.site = null;
    if (id !== this.preset) this.choose.emit(id);
  }

  showDesk(): void {
    this.site = null;
  }

  showTab(tab: SiteTab): void {
    this.site = tab;
    this.hideToast();
  }

  closeTab(tab: SiteTab, event: Event): void {
    event.stopPropagation();
    this.removeTabs([tab]);
  }

  isActive(tab: SiteTab): boolean {
    return this.site?.id === tab.id;
  }

  hideToast(): void {
    clearTimeout(this.toastTimer);
    this.toast = null;
  }

  /** Keeps the toast up while the pointer or focus is on it, so View can't vanish mid-reach. */
  holdToast(): void {
    clearTimeout(this.toastTimer);
  }

  releaseToast(): void {
    if (this.toast) this.hideToastAfter(TOAST_LINGER_MS);
  }

  // ---------- Desks and stills ----------

  private setLive(live: boolean): void {
    if (!live) {
      this.src = null;
      this.coverWithStill();
      return;
    }
    this.coverWithStill();
    this.switching = false;
    this.src = this.sanitizer.bypassSecurityTrustResourceUrl(this.loadUrl(this.preset));
  }

  /** Puts a still of the current desk on top at once, unless one is already showing. */
  private coverWithStill(): void {
    const top = this.stills[this.stills.length - 1];
    if (top?.id === this.preset && top.shown) return;
    this.stills = [...this.stills, { key: ++this.stillKey, id: this.preset, shown: true }];
  }

  /** The demo's address for a desk, with a load count its ready message echoes. */
  private loadUrl(id: DemoPresetId): string {
    this.loadSeq += 1;
    return new URL(`${DEMO_URL}?preset=${id}&load=${this.loadSeq}`, document.baseURI).href;
  }

  private fadeTo(id: DemoPresetId): void {
    this.switching = true;
    const still: Still = { key: ++this.stillKey, id, shown: false };
    this.stills = [...this.stills, still];
    const isCurrent = () => this.stills[this.stills.length - 1] === still;
    void preload(this.frames[id]).then(() => {
      if (!isCurrent()) return;
      requestAnimationFrame(() => {
        if (!isCurrent()) return;
        this.zone.run(() => (still.shown = true));
        // A beat past the fade, so the old desk never shows through as the new one loads.
        this.later(() => {
          if (!isCurrent()) return;
          // The new still covers everything beneath it now, old stills and old desk alike.
          this.stills = [still];
          this.switching = false;
          if (this.live) this.navigate(id);
        }, FADE_IN_MS + 60);
      });
    });
  }

  /** Loads a desk in the frame without adding to the page's history. */
  private navigate(id: DemoPresetId): void {
    const url = this.loadUrl(id);
    const frameWindow = this.frameRef?.nativeElement.contentWindow;
    try {
      if (frameWindow) {
        frameWindow.location.replace(url);
        return;
      }
    } catch {
      // Fall through to a new src.
    }
    this.src = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  /** The live desk has painted: fade away the stills over it. */
  private revealDesk(): void {
    const covered = this.stillKey;
    this.stills.forEach((still) => (still.shown = false));
    this.later(() => {
      this.stills = this.stills.filter((still) => still.shown || still.key > covered);
    }, FADE_OUT_MS);
  }

  // ---------- Pretend tabs ----------

  private openTabs(tabs: SiteTab[], groupName: string | null): void {
    const group = tabs[0].group;
    // A Tab Group Folder that is already open switches to its group, as in the extension.
    const openGroup = group && this.strip.find(
      (item) => item.group && item.group.name === group.name && item.group.color === group.color,
    )?.group;
    if (openGroup) {
      const first = this.siteTabs().find((tab) => tab.group === openGroup)!;
      this.flash(first);
      this.showToast(first, openGroup.name);
      return;
    }
    const fresh = tabs.filter((tab) => tab.group || !this.findTab(tab.url));
    const again = tabs.find((tab) => !tab.group && this.findTab(tab.url));
    if (fresh.length > 0) {
      if (group) this.strip.push({ key: `g${group.key}`, group, tab: null });
      for (const tab of fresh) this.strip.push({ key: `t${tab.id}`, group: null, tab });
      this.trim();
      this.flash(fresh[0]);
      this.showToast(fresh[0], groupName);
    } else if (again) {
      const open = this.findTab(again.url)!;
      this.flash(open);
      this.showToast(open, null);
    }
  }

  private findTab(url: string): SiteTab | undefined {
    return this.strip.find((item) => item.tab && !item.tab.group && item.tab.url === url)?.tab ?? undefined;
  }

  private siteTabs(): SiteTab[] {
    return this.strip.flatMap((item) => (item.tab ? [item.tab] : []));
  }

  /** Closes the oldest tabs (a group goes all at once) while there are too many. */
  private trim(): void {
    let tabs = this.siteTabs();
    while (tabs.length > MAX_SITE_TABS) {
      const oldest = tabs[0];
      this.removeTabs(oldest.group ? tabs.filter((tab) => tab.group === oldest.group) : [oldest]);
      tabs = this.siteTabs();
    }
  }

  private removeTabs(gone: SiteTab[]): void {
    this.strip = this.strip.filter((item) => !(item.tab && gone.includes(item.tab)));
    // A group's label goes with its last tab.
    this.strip = this.strip.filter(
      (item) => !item.group || this.strip.some((other) => other.tab?.group === item.group),
    );
    if (this.site && gone.includes(this.site)) this.site = null;
    if (this.toast && gone.includes(this.toast.tab)) this.hideToast();
  }

  private flash(tab: SiteTab): void {
    this.flashId = -1;
    this.cdr.detectChanges();
    requestAnimationFrame(() => this.zone.run(() => (this.flashId = tab.id)));
  }

  private showToast(tab: SiteTab, groupName: string | null): void {
    clearTimeout(this.toastTimer);
    this.toast = groupName
      ? { tab, title: groupName, text: 'opened as a tab group' }
      : { tab, title: tab.title, text: 'opened in a new tab' };
    this.hideToastAfter(TOAST_MS);
  }

  private hideToastAfter(ms: number): void {
    clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.zone.run(() => (this.toast = null)), ms);
  }

  // ---------- Messages from the demo ----------

  private onMessage = (event: MessageEvent) => {
    if (event.origin !== window.location.origin) return;
    if (event.source !== this.frameRef?.nativeElement.contentWindow) return;
    const data = event.data as { type?: unknown } | null;
    if (data?.type === 'startdesk-demo:ready') {
      const { preset, load } = data as { preset?: unknown; load?: unknown };
      if (this.switching || preset !== this.preset || load !== String(this.loadSeq)) return;
      this.zone.run(() => this.revealDesk());
    } else if (data?.type === 'startdesk-demo:open') {
      const opened = this.readOpen(data);
      if (opened) this.zone.run(() => this.openTabs(opened.tabs, opened.groupName));
    }
  };

  /** The tabs in an open message, checked: web links only, and icons the page can show. */
  private readOpen(data: unknown): { tabs: SiteTab[]; groupName: string | null } | null {
    const { tabs, group } = data as { tabs?: unknown; group?: unknown };
    if (!Array.isArray(tabs)) return null;
    let tabGroup: TabGroup | null = null;
    let groupName: string | null = null;
    if (group && typeof group === 'object') {
      const { name, color } = group as { name?: unknown; color?: unknown };
      if (typeof name === 'string' && typeof color === 'string' && GROUP_COLORS[color]) {
        groupName = name.trim().slice(0, 40) || 'Tab group';
        tabGroup = { key: this.nextId++, name: groupName, color: GROUP_COLORS[color] };
      }
    }
    const read: SiteTab[] = [];
    for (const raw of tabs.slice(0, MAX_SITE_TABS)) {
      const { url, title, icon } = (raw ?? {}) as { url?: unknown; title?: unknown; icon?: unknown };
      if (typeof url !== 'string') continue;
      let parsed: URL;
      try {
        parsed = new URL(url);
      } catch {
        continue;
      }
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') continue;
      const host = parsed.hostname.replace(/^www\./, '');
      const rest = `${parsed.pathname}${parsed.search}`;
      read.push({
        id: this.nextId++,
        url: parsed.href,
        host,
        path: rest === '/' ? '' : rest,
        title: (typeof title === 'string' && title.trim().slice(0, 80)) || host,
        icon: typeof icon === 'string' && /^(data:image\/|https?:\/\/)/.test(icon) ? icon : null,
        group: tabGroup,
      });
    }
    return read.length > 0 ? { tabs: read, groupName } : null;
  }

  private later(run: () => void, ms: number): void {
    const timer = window.setTimeout(() => {
      this.timers.delete(timer);
      this.zone.run(run);
    }, ms);
    this.timers.add(timer);
  }
}

/** Resolves once an image is ready to paint (or failed, or took too long). */
function preload(src: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image();
    image.src = src;
    const done = () => resolve();
    image.decode().then(done, done);
    window.setTimeout(done, 1500);
  });
}
