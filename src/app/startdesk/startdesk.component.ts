import { DOCUMENT, isPlatformServer } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Inject,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SdBrowserComponent } from './browser/sd-browser.component';
import { SdClosingComponent } from './closing/sd-closing.component';
import { SdFeaturesComponent } from './features/sd-features.component';
import { loadFonts } from './fonts';
import {
  DEMO_DESKTOPS,
  DemoDesktopId,
  InstallTarget,
  SUPPORT_EMAIL,
  TRY_LISTS,
  TryId,
  detectBrowser,
  installTarget,
} from './startdesk-content';
import { SdInstallComponent, SdInstallNoteComponent } from './install/sd-install.component';
import { SdTourComponent } from './tour/sd-tour.component';
import { TopoGlDirective } from './topo-gl.directive';
import { throwConfetti } from './tries/confetti';
import { SdTriesComponent } from './tries/sd-tries.component';

/**
 * StartDesk landing page (janton.dev/startdesk), modeled on
 * aidesigner.ai/desktop: a sticky hero panel with a topographic shader, copy
 * that fades as the live demo window rises over it with lists of things to
 * try in it, then the feature grid, pricing and a closing call to action.
 *
 * Styles are global but scoped under `.sd` (ViewEncapsulation.None), so the
 * section components share one set of tokens and primitives.
 */
@Component({
  selector: 'app-startdesk',
  standalone: true,
  imports: [
    RouterLink,
    TopoGlDirective,
    SdBrowserComponent,
    SdTourComponent,
    SdTriesComponent,
    SdFeaturesComponent,
    SdInstallComponent,
    SdInstallNoteComponent,
    SdClosingComponent,
  ],
  templateUrl: './startdesk.component.html',
  styleUrl: './startdesk.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class StartdeskComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('copy') private copyRef?: ElementRef<HTMLElement>;
  @ViewChild('demo') private demoRef?: ElementRef<HTMLElement>;
  @ViewChild('demoWindow') private demoWindowRef?: ElementRef<HTMLElement>;
  @ViewChild('header') private headerRef?: ElementRef<HTMLElement>;
  @ViewChild(SdBrowserComponent) private browser?: SdBrowserComponent;

  readonly desktops = DEMO_DESKTOPS;
  readonly supportEmail = SUPPORT_EMAIL;
  readonly year = new Date().getFullYear();
  install: InstallTarget = installTarget('chrome');

  /** The Desktop phones show a still of, or null for the recorded tour; the live demo switches its own. */
  still: DemoDesktopId | null = null;
  /** The live demo only loads where it is big enough to use. Elsewhere a recorded tour of it plays. */
  demoLive = false;
  /** Whether that's been decided. Until then the page has both, and its styles show the right one. */
  settled = false;
  /** What the visitor has tried in the demo so far. */
  tried: ReadonlySet<TryId> = new Set();
  /** Everything on the lists has just been done: point down the page, until the visitor moves on. */
  finished = false;
  menuOpen = false;

  private clearConfetti = () => {};
  private frame = 0;
  private demoTimer = 0;
  private wide?: MediaQueryList;

  constructor(
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
    @Inject(PLATFORM_ID) private platform: object,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('StartDesk · Your new tab, your desktop');
    this.meta.updateTag({
      name: 'description',
      content:
        'StartDesk replaces your browser’s new tab with a desktop you arrange yourself. Free for Chrome, Edge and Firefox.',
    });
    this.install = installTarget(detectBrowser(navigator.userAgent));
    loadFonts(this.doc);
  }

  ngAfterViewInit(): void {
    // Nothing to measure while the build renders the page's HTML.
    if (isPlatformServer(this.platform)) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
      this.update();
    });
    this.wide = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    this.wide.addEventListener('change', this.onWideChange);
    // Let the page paint before the demo's scripts and wallpaper start loading.
    this.demoTimer = window.setTimeout(() => this.onWideChange(), 450);
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    this.wide?.removeEventListener('change', this.onWideChange);
    cancelAnimationFrame(this.frame);
    clearTimeout(this.demoTimer);
    this.clearConfetti();
    this.title.setTitle('janton.dev');
  }

  get triedAll(): boolean {
    return TRY_LISTS.every(({ items }) => items.every(({ id }) => this.tried.has(id)));
  }

  onTried(id: TryId): void {
    if (this.triedAll) return;
    this.tried = new Set([...this.tried, id]);
    if (!this.triedAll) return;
    this.finished = true;
    this.zone.runOutsideAngular(() => (this.clearConfetti = throwConfetti(this.doc)));
  }

  /** On to what comes after the demo. */
  showMore(): void {
    this.finished = false;
    this.scrollTo('features');
  }

  /** An item on the lists was picked: bring the demo to rest if it isn't, and start the item in it. */
  startTry(id: TryId): void {
    this.finished = false;
    const box = this.demoWindowRef?.nativeElement.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) this.scrollTo('try');
    this.browser?.startTry(id);
  }

  scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    this.menuOpen = false;
    this.doc.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toTop(event: Event): void {
    event.preventDefault();
    this.menuOpen = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private onWideChange = () => {
    const live = !!this.wide?.matches;
    if (this.settled && live === this.demoLive) return;
    this.settled = true;
    this.demoLive = live;
    this.cdr.detectChanges();
  };

  private onScroll = () => {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  };

  /**
   * The nav turns into a floating island once the demo reaches it. While the
   * hero copy is sticky, it fades and lifts as the demo window rises over
   * it, and the window grows from 92% to full size on its way to rest, where
   * the lists of things to try fade in around it.
   */
  private update(): void {
    const header = this.headerRef?.nativeElement;
    const copy = this.copyRef?.nativeElement;
    const demo = this.demoRef?.nativeElement;
    const demoWindow = this.demoWindowRef?.nativeElement;
    if (!header || !copy || !demo || !demoWindow) return;
    header.toggleAttribute('data-island', demo.getBoundingClientRect().top < 60);

    if (getComputedStyle(copy).position !== 'sticky') {
      copy.style.removeProperty('opacity');
      copy.style.removeProperty('transform');
      copy.style.removeProperty('visibility');
      demoWindow.style.removeProperty('scale');
      demoWindow.style.removeProperty('will-change');
      demo.style.removeProperty('--sd-tries-in');
      demo.removeAttribute('data-tries-away');
      return;
    }
    const first = copy.firstElementChild as HTMLElement | null;
    const last = copy.lastElementChild as HTMLElement | null;
    if (!first || !last) return;
    const middle = (first.offsetTop + last.offsetTop + last.offsetHeight) / 2;
    const fadeEnd = demo.offsetTop - middle;
    const fade = fadeEnd > 0 ? clamp(window.scrollY / fadeEnd) : 1;
    copy.style.opacity = String(1 - fade);
    copy.style.transform = `translateY(${-24 * fade}px)`;
    copy.style.visibility = fade === 1 ? 'hidden' : 'visible';

    const restAt = demo.offsetTop - parseFloat(getComputedStyle(demo).scrollMarginTop || '0');
    const grow = restAt > 0 ? clamp(window.scrollY / restAt) : 1;
    demoWindow.style.scale = String(0.92 + grow * (2 - grow) * 0.08);
    demoWindow.style.willChange = grow > 0 && grow < 1 ? 'scale' : '';
    const triesIn = clamp((grow - 0.6) / 0.35);
    demo.style.setProperty('--sd-tries-in', triesIn.toFixed(3));
    demo.toggleAttribute('data-tries-away', triesIn < 0.5);
  }
}

function clamp(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}
