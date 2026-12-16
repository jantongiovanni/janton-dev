import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  OnDestroy,
  Output,
  ViewChild,
  ViewEncapsulation,
  signal,
} from '@angular/core';
import { JdMapGlDirective } from './jd-map-gl.directive';
import { climb } from './map-terrain';

type Pin = { name: string; target: string; x: number; y: number };

/**
 * The page's sections as summits on the map. Each starts at a spot in the
 * open part of the map (fractions of it) and climbs to the nearest peak.
 */
const PEAKS = [
  { name: 'Projects', target: 'projects', fx: 0.22, fy: 0.2 },
  { name: 'Work', target: 'work', fx: 0.78, fy: 0.46 },
  { name: 'About', target: 'about', fx: 0.36, fy: 0.74 },
];

/**
 * The hero as a trail map: a full-bleed topographic map (water to the west,
 * hills to the east) that lights up around the pointer, with the page's
 * sections pinned on its summits and the intro on the water to the left.
 */
@Component({
  selector: 'jd-hero',
  standalone: true,
  imports: [JdMapGlDirective],
  templateUrl: './jd-hero.component.html',
  styleUrl: './jd-hero.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JdHeroComponent implements AfterViewInit, OnDestroy {
  /** A section id to scroll to. */
  @Output() navigate = new EventEmitter<string>();

  @ViewChild('map') private mapRef?: ElementRef<HTMLElement>;
  @ViewChild('copy') private copyRef?: ElementRef<HTMLElement>;
  @ViewChild(JdMapGlDirective) private gl?: JdMapGlDirective;

  /** CSS pixels per world unit. */
  readonly unit = signal(560);
  readonly pins = signal<Pin[]>([]);

  private sizes?: ResizeObserver;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    const map = this.mapRef?.nativeElement;
    if (!map) return;
    this.zone.runOutsideAngular(() => {
      this.sizes = new ResizeObserver(() => this.zone.run(() => this.layout()));
      this.sizes.observe(map);
      // The copy's width depends on Inter, so place the pins again once it loads.
      document.fonts?.ready.then(() => this.zone.run(() => this.layout()));
      map.addEventListener('pointermove', this.onPointer, { passive: true });
      map.addEventListener('pointerleave', this.onLeave, { passive: true });
    });
  }

  ngOnDestroy(): void {
    const map = this.mapRef?.nativeElement;
    map?.removeEventListener('pointermove', this.onPointer);
    map?.removeEventListener('pointerleave', this.onLeave);
    this.sizes?.disconnect();
  }

  go(target: string, event: Event): void {
    event.preventDefault();
    this.navigate.emit(target);
  }

  /** Places the pins for the map's current size, in the open map right of the copy. */
  private layout(): void {
    const map = this.mapRef?.nativeElement;
    if (!map) return;
    const W = map.clientWidth;
    const H = map.clientHeight;
    const unit = W < 768 ? 420 : 560;
    this.unit.set(unit);

    // The copy's lines are shrink-wrapped, so its widest line marks where open map starts.
    const copy = this.copyRef?.nativeElement;
    const lines = copy ? Array.from(copy.children as HTMLCollectionOf<HTMLElement>) : [];
    const openLeft = copy ? copy.offsetLeft + Math.max(...lines.map((l) => l.offsetLeft + l.offsetWidth)) + 56 : W;
    const openRight = W - 140;
    if (W < 1024 || openRight - openLeft < 260) {
      this.pins.set([]);
      return;
    }
    this.pins.set(
      PEAKS.map((peak) => {
        const sx = openLeft + (openRight - openLeft) * peak.fx;
        const sy = 120 + (H - 260) * peak.fy;
        const top = climb((sx - W / 2) / unit, (H / 2 - sy) / unit, 0.12);
        const x = W / 2 + top.x * unit;
        const y = H / 2 - top.y * unit;
        const inside = x >= openLeft && x <= openRight && y >= 110 && y <= H - 110;
        return { name: peak.name, target: peak.target, x: inside ? x : sx, y: inside ? y : sy };
      }),
    );
  }

  /** The map's headlamp follows a mouse or pen, not a finger. */
  private onPointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const rect = this.mapRef?.nativeElement.getBoundingClientRect();
    if (rect) this.gl?.pointer(event.clientX - rect.left, event.clientY - rect.top);
  };

  private onLeave = () => this.gl?.pointer(null);
}
