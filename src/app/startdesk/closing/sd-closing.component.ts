import { AfterViewInit, Component, ElementRef, Input, NgZone, OnDestroy, ViewEncapsulation } from '@angular/core';
import { FAQS, FREE_INCLUDES, InstallTarget, ONBOARDING_STEPS, installTarget } from '../startdesk-content';
import { TopoGlDirective } from '../topo-gl.directive';

/** The page's closing run: onboarding, pricing, questions and the final call to action. */
@Component({
  selector: 'sd-closing',
  standalone: true,
  imports: [TopoGlDirective],
  templateUrl: './sd-closing.component.html',
  styleUrl: './sd-closing.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdClosingComponent implements AfterViewInit, OnDestroy {
  @Input() install: InstallTarget = installTarget('chrome');

  readonly steps = ONBOARDING_STEPS;
  /** How many Welcome steps the mock shows as done. */
  readonly done = 4;
  readonly includes = FREE_INCLUDES;
  readonly faqs = FAQS;
  /** The odometer's strip: it spins once all the way round and lands back on 0. */
  readonly digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  private observer?: IntersectionObserver;

  constructor(
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
  ) {}

  /** The checklist and the price play once, the first time they come into view. */
  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-seen');
            this.observer?.unobserve(entry.target);
          }
        },
        { threshold: 0.35 },
      );
      this.host.nativeElement.querySelectorAll('.sd-once').forEach((el) => this.observer?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
