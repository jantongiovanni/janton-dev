import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Inject,
  NgZone,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SdBrowserComponent } from './browser/sd-browser.component';
import { SdClosingComponent } from './closing/sd-closing.component';
import { SdFeaturesComponent } from './features/sd-features.component';
import { DEMO_PRESETS, DemoPresetId, InstallTarget, detectBrowser, installTarget } from './startdesk-content';
import { TopoGlDirective } from './topo-gl.directive';

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500&display=swap';

/**
 * StartDesk landing page (janton.dev/startdesk), modeled on
 * aidesigner.ai/desktop: a sticky hero panel with a topographic shader, copy
 * that fades as the live demo window rises over it, then the feature grid,
 * pricing and a closing call to action.
 *
 * Styles are global but scoped under `.sd` (ViewEncapsulation.None), so the
 * section components share one set of tokens and primitives.
 */
@Component({
  selector: 'app-startdesk',
  standalone: true,
  imports: [RouterLink, TopoGlDirective, SdBrowserComponent, SdFeaturesComponent, SdClosingComponent],
  templateUrl: './startdesk.component.html',
  styleUrl: './startdesk.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class StartdeskComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('copy') private copyRef?: ElementRef<HTMLElement>;
  @ViewChild('demo') private demoRef?: ElementRef<HTMLElement>;
  @ViewChild('demoWindow') private demoWindowRef?: ElementRef<HTMLElement>;
  @ViewChild('header') private headerRef?: ElementRef<HTMLElement>;

  readonly presets = DEMO_PRESETS;
  readonly year = new Date().getFullYear();
  install: InstallTarget = installTarget('chrome');

  /** Which preset the demo window shows. */
  preset: DemoPresetId = 'joe';
  /** The live demo only loads where it is big enough to use. */
  demoLive = false;
  menuOpen = false;

  private frame = 0;
  private demoTimer = 0;
  private wide?: MediaQueryList;

  constructor(
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('StartDesk · Your new tab, your desktop');
    this.meta.updateTag({
      name: 'description',
      content:
        'StartDesk replaces your browser’s new tab with a desktop you arrange yourself. Free for Chrome, Edge and Firefox.',
    });
    this.install = installTarget(detectBrowser(navigator.userAgent));
    this.loadFonts();
  }

  ngAfterViewInit(): void {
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
    this.title.setTitle('janton.dev');
  }

  /** Switches the demo window to a preset; each one is a fresh, unsaved copy. */
  choosePreset(id: DemoPresetId): void {
    this.preset = id;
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
    if (live === this.demoLive) return;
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
   * it, and the window grows from 92% to full size on its way to rest.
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
  }

  private loadFonts(): void {
    if (this.doc.querySelector(`link[href="${FONTS_HREF}"]`)) return;
    const link = this.doc.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_HREF;
    this.doc.head.appendChild(link);
  }
}

function clamp(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}
