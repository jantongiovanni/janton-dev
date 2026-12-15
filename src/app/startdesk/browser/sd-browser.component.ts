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

/** A still of a desk: the whole desk on phones, and on a computer a stand-in until the live desk first paints. */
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

/**
 * How long a desk takes to fade in: the same 300ms as a fresh StartDesk new
 * tab (#desktop's startdesk-card-fadein in winstart's card.css). The CSS
 * transitions on the view's iframe and stills match it.
 */
const DESK_FADE_MS = 300;
const TOAST_MS = 4000;
/** How long the toast stays once the pointer or focus leaves it. */
const TOAST_LINGER_MS = 1600;
/** Most pretend tabs open at once; the oldest close to make room. */
const MAX_SITE_TABS = 6;

/**
 * The demo window: a browser the size of a 1080p screen whose first tabs are
 * the demo's desks. On a computer the view is the live app. Every desk opens
 * like a fresh new tab: the view shows the desk's tone at once, and the desk
 * fades in once it has painted. A link the demo opens becomes a pretend tab
 * here instead of a real one. Phones only get the stills, which fade in the
 * same way.
 */
@Component({
  selector: 'sd-browser',
  standalone: true,
  templateUrl: './sd-browser.component.html',
  styleUrl: './sd-browser.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdBrowserComponent implements OnInit, OnChanges, OnDestroy {
  /** The desk to show; switching it opens the new desk like a fresh tab. */
  @Input({ required: true }) preset!: DemoPresetId;
  /** Whether to run the live demo (big screens with a mouse) or only show stills. */
  @Input() live = false;
  /** A desk tab was picked. */
  @Output() choose = new EventEmitter<DemoPresetId>();

  @ViewChild('frame') private frameRef?: ElementRef<HTMLIFrameElement>;

  readonly presets = DEMO_PRESETS;
  readonly frames = SHOTS.frames;

  src: SafeResourceUrl | null = null;
  /** Whether the live desk has painted and is on show. */
  deskShown = false;
  stills: Still[] = [];
  strip: StripItem[] = [];
  /** The pretend tab on show, or null for the desk. */
  site: SiteTab | null = null;
  toast: Toast | null = null;
  /** The tab that just opened, or was asked for again, glows for a moment. */
  flashId = -1;

  private stillKey = 0;
  private loadSeq = 0;
  private nextId = 1;
  private timers = new Set<number>();
  private toastTimer = 0;

  constructor(
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    if (this.stills.length === 0) this.standIn();
    this.zone.runOutsideAngular(() => window.addEventListener('message', this.onMessage));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['preset'] && !changes['preset'].firstChange) {
      this.site = null;
      this.openDesk(this.preset);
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

  /** The color the view shows while a desk opens. */
  get tone(): string {
    return this.presets.find((p) => p.id === this.preset)?.tone ?? '#0b0711';
  }

  get demoHref(): string {
    return `${DEMO_URL}?preset=${this.preset}`;
  }

  altFor(id: DemoPresetId): string {
    const name = this.presets.find((p) => p.id === id)?.name ?? '';
    return `A StartDesk new tab, ${name}: Cards arranged around a topographic wallpaper.`;
  }

  /** A desk tab: the desk on show comes back to the front; another one opens. */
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

  /** A still has loaded (or failed): fade it in, if it isn't showing yet. */
  stillLoaded(still: Still): void {
    if (still.shown) return;
    requestAnimationFrame(() => this.zone.run(() => (still.shown = true)));
  }

  private setLive(live: boolean): void {
    this.deskShown = false;
    // A still of the desk shows at once; on a computer only until the live desk has painted.
    this.standIn();
    this.src = live ? this.sanitizer.bypassSecurityTrustResourceUrl(this.loadUrl(this.preset)) : null;
  }

  /** Shows a still of the current desk at once, keeping one that already shows it. */
  private standIn(): void {
    const current = this.stills[0];
    if (current?.id === this.preset && current.shown) return;
    this.stills = [{ key: ++this.stillKey, id: this.preset, shown: true }];
  }

  /**
   * Opens a desk the way a new tab opens: the old desk goes at once, the view
   * shows the new desk's tone, and the desk fades in once it has painted (a
   * still fades in once it has loaded). No still stands in for it.
   */
  private openDesk(id: DemoPresetId): void {
    this.deskShown = false;
    if (this.live) {
      this.stills = [];
      this.navigate(id);
    } else {
      this.stills = [{ key: ++this.stillKey, id, shown: false }];
    }
  }

  /** The demo's address for a desk, with a load count its ready message echoes. */
  private loadUrl(id: DemoPresetId): string {
    this.loadSeq += 1;
    return new URL(`${DEMO_URL}?preset=${id}&load=${this.loadSeq}`, document.baseURI).href;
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

  /** The live desk has painted: fade it in, then drop the still it covered. */
  private revealDesk(): void {
    this.deskShown = true;
    if (this.stills.length === 0) return;
    const covered = this.stillKey;
    this.later(() => {
      if (this.deskShown) this.stills = this.stills.filter((still) => still.key > covered);
    }, DESK_FADE_MS + 100);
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
      if (preset !== this.preset || load !== String(this.loadSeq)) return;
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
