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
import { JdAboutComponent } from './about/jd-about.component';
import { JdHeroComponent } from './hero/jd-hero.component';
import { DESCRIPTION, FEATURED } from './home-content';
import { JdIconsComponent } from './icons/jd-icons.component';
import { JdProjectsComponent } from './projects/jd-projects.component';
import { JdWorkComponent } from './work/jd-work.component';

/**
 * The janton.dev homepage: a trail map hero, the latest project (StartDesk)
 * in a browser window, then more projects, work at BizzyCar, a bit about Joe
 * and a way to say hi.
 *
 * Styles are global but scoped under `.jd` (ViewEncapsulation.None), so the
 * section components share one set of tokens and primitives.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, JdIconsComponent, JdHeroComponent, JdProjectsComponent, JdWorkComponent, JdAboutComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('header') private headerRef?: ElementRef<HTMLElement>;
  @ViewChild('featureWindow') private windowRef?: ElementRef<HTMLElement>;

  readonly featured = FEATURED;
  readonly year = new Date().getFullYear();
  menuOpen = false;

  private frame = 0;
  private seen?: IntersectionObserver;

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
      // The window settles in (scales up) the first time it comes into view.
      const win = this.windowRef?.nativeElement;
      if (win) {
        this.seen = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            win.classList.add('is-seen');
            this.seen?.disconnect();
          },
          { threshold: 0.25 },
        );
        this.seen.observe(win);
      }
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    cancelAnimationFrame(this.frame);
    this.seen?.disconnect();
  }

  scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    this.menuOpen = false;
    const target = this.doc.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // A project card picked from the map lights up (again, if it already did).
    if (target?.classList.contains('jd-project')) {
      target.classList.remove('is-pinged');
      void target.offsetWidth;
      target.classList.add('is-pinged');
    }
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

  /** The nav turns into a floating island as soon as the page scrolls. */
  private update(): void {
    this.headerRef?.nativeElement.toggleAttribute('data-island', window.scrollY > 24);
  }
}
