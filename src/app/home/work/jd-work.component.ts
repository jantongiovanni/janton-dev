import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewEncapsulation,
} from '@angular/core';
import { TopoGlDirective } from '../../startdesk/topo-gl.directive';
import { BIZZYCAR_URL, PR_SPLIT, ROLES, YEAR } from '../home-content';

/**
 * Work: Joe's roles at BizzyCar, then 2026, the year he went fullstack, as a
 * stat block (with the StartDesk page's dither topo) and a chart of his merged
 * pull requests, split by web and API.
 */
@Component({
  selector: 'jd-work',
  standalone: true,
  imports: [TopoGlDirective],
  templateUrl: './jd-work.component.html',
  styleUrl: './jd-work.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JdWorkComponent implements AfterViewInit, OnDestroy {
  readonly bizzycar = BIZZYCAR_URL;
  readonly roles = ROLES;
  readonly year = YEAR;

  /** The before/after-July bars, as a share of the longest one. */
  readonly split = PR_SPLIT.map((row) => {
    const total = row.front + row.back;
    return { ...row, total, share: total / Math.max(...PR_SPLIT.map((r) => r.front + r.back)) };
  });

  private observer?: IntersectionObserver;

  constructor(
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
  ) {}

  /** `.jd-once` visuals (the chart's bars) play once, the first time they come into view. */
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
      this.host.nativeElement.querySelectorAll('.jd-once').forEach((el) => this.observer?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
