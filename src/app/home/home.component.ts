import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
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
import { TopoGlDirective } from '../startdesk/topo-gl.directive';
import { JdAboutComponent } from './about/jd-about.component';
import { DESCRIPTION, FEATURED } from './home-content';
import { JdIconsComponent } from './icons/jd-icons.component';
import { JdProjectsComponent } from './projects/jd-projects.component';
import { JdWorkComponent } from './work/jd-work.component';

/**
 * The janton.dev homepage, built from the StartDesk page's parts: a sticky
 * hero panel with the topographic shader, copy that fades as a window (the
 * latest project, StartDesk) rises over it, then more projects, work at
 * BizzyCar, a bit about Joe and a way to say hi.
 *
 * Styles are global but scoped under `.jd` (ViewEncapsulation.None), so the
 * section components share one set of tokens and primitives.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, TopoGlDirective, JdIconsComponent, JdProjectsComponent, JdWorkComponent, JdAboutComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('header') private headerRef?: ElementRef<HTMLElement>;
  @ViewChild('copy') private copyRef?: ElementRef<HTMLElement>;
  @ViewChild('feature') private featureRef?: ElementRef<HTMLElement>;
  @ViewChild('featureWindow') private windowRef?: ElementRef<HTMLElement>;

  readonly featured = FEATURED;
  readonly year = new Date().getFullYear();
  menuOpen = false;

  private frame = 0;

  constructor(
    private zone: NgZone,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('janton.dev');
    this.meta.updateTag({ name: 'description', content: DESCRIPTION });
  }

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
      this.update();
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    cancelAnimationFrame(this.frame);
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

  private onScroll = () => {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  };

  /**
   * The nav turns into a floating island once the window reaches it. While
   * the hero copy is sticky, it fades and lifts as the window rises over it,
   * and the window grows from 92% to full size on its way to rest.
   */
  private update(): void {
    const header = this.headerRef?.nativeElement;
    const copy = this.copyRef?.nativeElement;
    const feature = this.featureRef?.nativeElement;
    const win = this.windowRef?.nativeElement;
    if (!header || !copy || !feature || !win) return;
    header.toggleAttribute('data-island', feature.getBoundingClientRect().top < 60);

    if (getComputedStyle(copy).position !== 'sticky') {
      copy.style.removeProperty('opacity');
      copy.style.removeProperty('transform');
      copy.style.removeProperty('visibility');
      win.style.removeProperty('scale');
      win.style.removeProperty('will-change');
      return;
    }
    const first = copy.firstElementChild as HTMLElement | null;
    const last = copy.lastElementChild as HTMLElement | null;
    if (!first || !last) return;
    const middle = (first.offsetTop + last.offsetTop + last.offsetHeight) / 2;
    const fadeEnd = feature.offsetTop - middle;
    const fade = fadeEnd > 0 ? clamp(window.scrollY / fadeEnd) : 1;
    copy.style.opacity = String(1 - fade);
    copy.style.transform = `translateY(${-24 * fade}px)`;
    copy.style.visibility = fade === 1 ? 'hidden' : 'visible';

    const restAt = feature.offsetTop - parseFloat(getComputedStyle(feature).scrollMarginTop || '0');
    const grow = restAt > 0 ? clamp(window.scrollY / restAt) : 1;
    win.style.scale = String(0.92 + grow * (2 - grow) * 0.08);
    win.style.willChange = grow > 0 && grow < 1 ? 'scale' : '';
  }
}

function clamp(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}
