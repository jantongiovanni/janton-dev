import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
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
import { BIZZYCAR_URL, CAMPAIGN_STEPS, COVERAGE, PR_SPLIT, ROLES, WORK_TILES, YEAR } from '../home-content';

/** Line glyphs (24x24, stroked) for the work section's tiles and mock UIs. */
const GLYPHS: Record<string, string> = {
  blocks: 'M4.5 4.5h6v6h-6z M13.5 4.5h6v6h-6z M4.5 13.5h6v6h-6z M16.5 13.5v6 M13.5 16.5h6',
  spark: 'M11 4l1.6 4.4L17 10l-4.4 1.6L11 16l-1.6-4.4L5 10l4.4-1.6z M18 14.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z',
  wrench:
    'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  pin: 'M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z M12 9.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3',
  check: 'M6 12.5l4 4 8-9',
  alert: 'M12 4.5l8.5 15h-17z M12 10.5v4 M12 17.2v.1',
  download: 'M12 4v10 M8 10l4 4 4-4 M5 15v4h14v-4',
  clipboard: 'M9 4h6v3H9z M7.5 5.5H5.5V20h13V5.5h-2',
  chevron: 'M8 10l4 4 4-4',
};

/** Coverage chart scale: the x axis runs from 70% to 100%. */
const AXIS_MIN = 70;
const AXIS_MAX = 100;

/**
 * Work: Joe's roles at BizzyCar, then 2026, the year he went fullstack, as a
 * stat block (with the StartDesk page's dither topo), four highlights with
 * small visuals, and a row of tiles.
 */
@Component({
  selector: 'jd-work',
  standalone: true,
  imports: [DecimalPipe, NgTemplateOutlet, TopoGlDirective],
  templateUrl: './jd-work.component.html',
  styleUrl: './jd-work.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JdWorkComponent implements AfterViewInit, OnDestroy {
  readonly glyphs = GLYPHS;
  readonly bizzycar = BIZZYCAR_URL;
  readonly roles = ROLES;
  readonly year = YEAR;
  readonly tiles = WORK_TILES;
  readonly steps = CAMPAIGN_STEPS;

  /** The before/after-July bars, as a share of the longest one. */
  readonly split = PR_SPLIT.map((row) => {
    const total = row.front + row.back;
    return { ...row, total, share: total / Math.max(...PR_SPLIT.map((r) => r.front + r.back)) };
  });

  readonly coverage = COVERAGE.map((m) => ({ ...m, from: axis(m.before), to: axis(m.after) }));
  readonly ticks = [70, 80, 90, 100].map((value) => ({ value, at: axis(value) }));

  /** Lead Sizing mock: skeleton widths (percent of each cell) for its rows. */
  readonly tableRows = [
    [72, 40, 55, 30],
    [58, 62, 35, 48],
    [80, 30, 66, 40],
    [50, 52, 44, 26],
    [66, 44, 58, 52],
    [76, 36, 40, 34],
  ];

  /** Service Engine inbox mock. */
  readonly inbox = [
    { initial: 'M', color: '#3b6cf6', name: 46, preview: 78, assignee: 'AI agent', ai: true },
    { initial: 'D', color: '#e5484d', name: 38, preview: 64, assignee: 'Advisor', ai: false },
    { initial: 'K', color: '#22a35a', name: 52, preview: 70, assignee: 'AI agent', ai: true },
    { initial: 'R', color: '#f59e0b', name: 34, preview: 58, assignee: 'Unassigned', ai: false },
  ];

  private observer?: IntersectionObserver;

  constructor(
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
  ) {}

  /**
   * `.jd-once` visuals play once, the first time they come into view;
   * `.jd-anim` loops only run while their cell is on screen.
   */
  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target;
            if (el.classList.contains('jd-once')) {
              if (!entry.isIntersecting) continue;
              el.classList.add('is-seen');
              this.observer?.unobserve(el);
            } else {
              el.classList.toggle('is-playing', entry.isIntersecting);
            }
          }
        },
        { threshold: 0.35 },
      );
      this.host.nativeElement.querySelectorAll('.jd-once, .jd-anim').forEach((el) => this.observer?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}

function axis(value: number): number {
  return (value - AXIS_MIN) / (AXIS_MAX - AXIS_MIN);
}
