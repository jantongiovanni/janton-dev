import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { Browser, FAQS, FREE_INCLUDES, InstallTarget, ONBOARDING_STEPS, installTarget } from '../startdesk-content';
import { SdInstallComponent, SdInstallNoteComponent } from '../install/sd-install.component';
import { SdNotifyComponent } from '../notify/sd-notify.component';
import { TopoGlDirective } from '../topo-gl.directive';

/** The page's closing run: onboarding, pricing, questions and the final call to action. */
@Component({
  selector: 'sd-closing',
  standalone: true,
  imports: [SdInstallComponent, SdInstallNoteComponent, SdNotifyComponent, TopoGlDirective],
  templateUrl: './sd-closing.component.html',
  styleUrl: './sd-closing.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdClosingComponent implements AfterViewInit, OnDestroy {
  @Input() install: InstallTarget = installTarget('chrome');

  get otherBrowsers(): Browser[] {
    return (['chrome', 'edge', 'firefox'] as const).filter((b) => b !== this.install.browser);
  }

  /** "Add to Firefox" was pressed in another browser, and there's no store page to go to yet. */
  askedForFirefox = false;

  readonly steps = ONBOARDING_STEPS;
  /** How many Welcome steps the mock shows as done. */
  readonly done = 5;
  readonly includes = FREE_INCLUDES;
  readonly faqs = FAQS;
  /** Each odometer wheel's strip, 0 to 9 and round to 0 again. */
  readonly digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  /** The wheels, by place: tens, ones. */
  readonly wheels = [10, 1];

  @ViewChild('odo') private odoRef?: ElementRef<HTMLElement>;
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor(
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
  ) {}

  /** The checklist and the price play once, the first time they come into view. */
  ngAfterViewInit(): void {
    const odo = this.odoRef?.nativeElement ?? null;
    const counts = odo !== null && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Without motion (or script) the price just reads $0.
    if (counts && odo) {
      // Start at $99 without animating the wheels open.
      odo.classList.add('is-still');
      setOdometer(odo, START_POSITIONS);
      void odo.offsetWidth;
      odo.classList.remove('is-still');
    }
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-seen');
            this.observer?.unobserve(entry.target);
            if (counts && odo && entry.target.contains(odo)) this.countDown(odo);
          }
        },
        { threshold: 0.35 },
      );
      this.host.nativeElement.querySelectorAll('.sd-once').forEach((el) => this.observer?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }

  /**
   * Rolls the price from $99 down to $0. Each wheel rolls down to 0 on its
   * own, the ones wheel through a couple of extra turns, and the tens wheel
   * finishes first and narrows away, like a mechanical odometer's.
   */
  private countDown(odo: HTMLElement): void {
    let started = 0;
    const step = (now: number) => {
      started ||= now;
      const elapsed = now - started - COUNT_DELAY_MS;
      setOdometer(
        odo,
        ROLLS.map(({ turns, ms }) => (9 + 10 * turns) * (1 - easeInOut(clamp(elapsed / ms)))),
      );
      this.frame = elapsed < ROLLS[ROLLS.length - 1].ms ? requestAnimationFrame(step) : 0;
    };
    this.frame = requestAnimationFrame(step);
  }
}

/** How each wheel (tens, ones) rolls from 9 to 0: extra full turns, and how long it takes. */
const ROLLS = [
  { turns: 0, ms: 1700 },
  { turns: 2, ms: 2400 },
];
/** The price the odometer starts at, one 9 per wheel. */
const START_POSITIONS = ROLLS.map(({ turns }) => 9 + 10 * turns);
const COUNT_DELAY_MS = 250;

function clamp(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}

/**
 * Turns each wheel to its position, counted in digits rolled from 0 (so 9
 * shows a 9, and 19 shows a 9 one turn further up). A higher wheel narrows
 * away (see the CSS) as it settles on 0, so the price ends as a single 0.
 */
function setOdometer(odo: HTMLElement, positions: number[]): void {
  const wheels = odo.querySelectorAll<HTMLElement>('.sd-odo-wheel');
  wheels.forEach((wheel, index) => {
    const position = positions[index] ?? 0;
    const strip = wheel.firstElementChild as HTMLElement | null;
    if (strip) strip.style.transform = `translateY(${-(position % 10)}em)`;
    if (index < wheels.length - 1) wheel.classList.toggle('is-gone', position < 0.5);
  });
}
