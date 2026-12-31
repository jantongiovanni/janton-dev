import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  Input,
  NgZone,
  OnChanges,
  OnDestroy,
  PLATFORM_ID,
  SimpleChanges,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { SdBrowserComponent } from '../browser/sd-browser.component';
import { DEMO_DESKTOPS, DEMO_TOUR, DemoDesktopId, TRY_LISTS } from '../startdesk-content';

/** How much of the tour has to be on screen for it to start, and to keep going. */
const START_SHARE = 0.6;
const STAY_SHARE = 0.2;

/**
 * What phones and tablets get in place of the live demo: a silent, looping
 * recording of someone doing everything on the lists of things to try. It
 * plays while it's on screen, and a tap pauses it. It waits for a tap to start
 * where the visitor asked for less motion or less data, or the browser won't
 * let it play by itself. The first Desktop is the tour's; the others show a
 * still.
 */
@Component({
  selector: 'sd-tour',
  standalone: true,
  imports: [SdBrowserComponent],
  templateUrl: './sd-tour.component.html',
  styleUrl: './sd-tour.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdTourComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) desktop!: DemoDesktopId;

  @ViewChild('film') private filmRef!: ElementRef<HTMLVideoElement>;

  readonly tour = DEMO_TOUR;
  readonly label =
    'A silent tour of the demo: ' + TRY_LISTS.flatMap(({ items }) => items.map(({ title }) => title)).join(', ');

  playing = false;

  /** Whether it may play by itself: until the visitor pauses it, or from when they play it. */
  private wanted = true;
  private seen = false;
  private watcher?: IntersectionObserver;

  constructor(
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platform: object,
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformServer(this.platform)) return;
    // Set as an attribute only, it wouldn't count, and only a muted video may play by itself.
    this.film.muted = true;
    this.wanted = !prefersLess();
    this.zone.runOutsideAngular(() => {
      this.watcher = new IntersectionObserver(([{ intersectionRatio }]) => this.onSeen(intersectionRatio), {
        threshold: [STAY_SHARE, START_SHARE],
      });
      this.watcher.observe(this.film);
    });
  }

  ngOnChanges({ desktop }: SimpleChanges): void {
    if (desktop && !desktop.firstChange) this.update();
  }

  ngOnDestroy(): void {
    this.watcher?.disconnect();
  }

  get onTour(): boolean {
    return this.desktop === DEMO_DESKTOPS[0].id;
  }

  get name(): string {
    return DEMO_DESKTOPS.find(({ id }) => id === this.desktop)!.name;
  }

  toggle(): void {
    this.wanted = this.film.paused;
    // A tap plays it however little of it is on screen.
    this.seen ||= this.wanted;
    this.update();
  }

  onSeen(share: number): void {
    this.seen = share >= (this.seen ? STAY_SHARE : START_SHARE);
    this.update();
  }

  private get film(): HTMLVideoElement {
    return this.filmRef.nativeElement;
  }

  private update(): void {
    if (this.wanted && this.seen && this.onTour) {
      // Refused in a phone's low power mode, say. The play button is there for that.
      this.film.play().catch(() => {});
    } else {
      this.film.pause();
    }
  }
}

/** Whether the visitor asked for less motion, or to save data. */
function prefersLess(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return !!connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
