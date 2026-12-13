import { CommonModule, DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, NgZone, OnDestroy, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

/**
 * StartDesk landing page (janton.dev/startdesk).
 *
 * Everything that is still a placeholder lives in `links`, `media` and the copy
 * arrays below, so swapping in real assets/links is a one-file change.
 */
@Component({
  selector: 'app-startdesk',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './startdesk.component.html',
  styleUrl: './startdesk.component.scss',
})
export class StartdeskComponent implements OnInit, AfterViewInit, OnDestroy {
  // TODO(launch): real store listing URLs
  links = {
    chrome: '#install',
    firefox: '#install',
    edge: '#install',
  };

  // TODO(assets): drop files into src/assets/startdesk/ and set these paths.
  // While a value is empty, a CSS-built mock of the UI is shown instead.
  media = {
    heroVideo: '',        // e.g. 'assets/startdesk/hero-loop.mp4'
    heroPoster: '',       // e.g. 'assets/startdesk/hero-poster.jpg'
    demoVideo: '',        // e.g. 'assets/startdesk/demo.mp4'
    demoPoster: '',
  };

  // Placeholder copy, swap with launch-plan text.
  features = [
    { icon: 'grid', title: 'Cards for everything', text: 'Links, notes, to-dos, clocks, weather. Drop them anywhere on your desk and resize to fit.' },
    { icon: 'keyboard', title: 'Keyboard first', text: 'Search, jump and open anything without touching the mouse.' },
    { icon: 'cursor', title: 'Right-click anything', text: 'Every card has a context menu with the options you actually need.' },
    { icon: 'lock', title: 'Local and private', text: 'Your desk lives in your browser. No account, no tracking.' },
    { icon: 'bolt', title: 'Instant', text: 'Opens before you finish pressing Ctrl+T. No spinners, ever.' },
  ];

  pinnedTiles = ['Mail', 'GitHub', 'Calendar', 'Docs', 'Music', 'News', 'Figma', 'Notes'];

  checklist = [
    { title: 'Open a new tab', done: true },
    { title: 'Pin your first card', done: true },
    { title: 'Right-click a card', done: false },
    { title: 'Try the command bar', done: false },
    { title: 'Open Settings', done: false },
  ];

  faqs = [
    { q: 'Which browsers does StartDesk work in?', a: 'Chrome, Edge, Brave and other Chromium browsers, plus Firefox.' },
    { q: 'Do I need an account?', a: 'No. Install it, open a new tab, and you are in.' },
    { q: 'Where is my data stored?', a: 'Locally, in your browser. Nothing is sent to a server.' },
    { q: 'What happened to WinStart?', a: 'It grew up. StartDesk is the same idea, rebuilt from the ground up.' },
  ];

  year = new Date().getFullYear();
  navScrolled = false;

  private rafId = 0;
  private host: HTMLElement;
  private onScroll = () => {
    if (this.rafId) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = 0;
      this.update();
    });
  };

  constructor(
    el: ElementRef<HTMLElement>,
    private zone: NgZone,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
  ) {
    this.host = el.nativeElement;
  }

  ngOnInit(): void {
    this.title.setTitle('StartDesk · Your new tab, your desk');
    this.meta.updateTag({ name: 'description', content: 'StartDesk turns every new tab into a calm, fast desk of cards for your links, notes and tools.' });
  }

  ngAfterViewInit(): void {
    // Scroll work runs outside Angular so it never triggers change detection.
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });
    this.update();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    cancelAnimationFrame(this.rafId);
    this.title.setTitle('janton.dev');
  }

  scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    this.doc.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** Sets CSS vars the stylesheet uses for the hero fade and the floating nav. */
  private update(): void {
    const y = window.scrollY;
    const vh = window.innerHeight || 1;
    const fade = Math.min(1, Math.max(0, y / (vh * 0.45)));
    this.host.style.setProperty('--hero-fade', fade.toFixed(3));
    const scrolled = y > 40;
    if (scrolled !== this.navScrolled) {
      this.navScrolled = scrolled;
      this.host.classList.toggle('is-scrolled', scrolled);
    }
  }
}
