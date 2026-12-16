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
import { SEA, terrain } from './map-terrain';

type Pin = { name: string; target: string; big: boolean; x: number; y: number };
type Box = { l: number; r: number; t: number; b: number };

/**
 * The map's pins, in the order they're placed: every project (StartDesk's is
 * the big one), grouped together, then Work and About further down. `reach`
 * is how far, in CSS pixels, a pin may move from its spot to sit on a summit.
 */
const SPOTS: { name: string; target: string; big?: boolean; reach: number }[] = [
  { name: 'StartDesk', target: 'projects', big: true, reach: 48 },
  { name: 'TopoMap', target: 'topomap', reach: 30 },
  { name: 'janton.dev', target: 'jantondev', reach: 30 },
  { name: 'New Tab Redirect', target: 'redirect', reach: 30 },
  { name: 'Work', target: 'work', reach: 64 },
  { name: 'About', target: 'about', reach: 64 },
];

/** A pin's box around its summit, from the styles in jd-hero.component.scss (JetBrains Mono is 0.6em wide, plus 0.06em tracking). */
function pinBox(name: string, big: boolean | undefined, x: number, y: number): Box {
  const l = x - (big ? 9 : 6);
  const w = big ? name.length * 14 * 0.66 + 52 : name.length * 11 * 0.66 + 36;
  const h = big ? 32 : 23;
  return { l, r: l + w, t: y - h / 2, b: y + h / 2 };
}

const GAP = 12;
const clear = (a: Box, b: Box) => a.r + GAP <= b.l || b.r + GAP <= a.l || a.b + GAP <= b.t || b.b + GAP <= a.t;

/**
 * The hero as a trail map: a full-bleed topographic map (water to the west,
 * hills to the east) that lights up around the pointer, with Joe's projects,
 * his work and his about pinned on its summits and the intro to the left.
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

  /**
   * Places the pins for the map's current size, in the open map right of the
   * copy: each one takes the summit nearest its spot (StartDesk the highest)
   * where its label has room.
   */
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
    const left = copy ? copy.offsetLeft + Math.max(...lines.map((l) => l.offsetLeft + l.offsetWidth)) + 56 : W;
    const right = W - 28;
    const top = 112;
    const bottom = H - 96;
    // Room for the summits themselves; their labels may run on toward `right`.
    const w = W - 140 - left;
    const h = bottom - top;
    if (W < 1024 || w < 300) {
      this.pins.set([]);
      return;
    }

    // The projects keep the same loose group at any size, a little roomier on big screens.
    const s = Math.min(1.6, Math.max(1, Math.min(w / 480, h / 690)));
    const ax = left + w * 0.28;
    const ay = top + h * 0.07;
    const spots: Record<string, [number, number]> = {
      projects: [ax, ay],
      topomap: [ax - 60 * s, ay + 95 * s],
      jantondev: [ax + 110 * s, ay + 70 * s],
      redirect: [ax + 30 * s, ay + 165 * s],
      work: [left + w * 0.72, top + h * 0.54],
      about: [left + w * 0.3, top + h * 0.82],
    };

    const taken: Box[] = [];
    const pins: Pin[] = [];
    for (const spot of SPOTS) {
      const [sx, sy] = spots[spot.target];
      const fits = (x: number, y: number) => {
        const box = pinBox(spot.name, spot.big, x, y);
        return x >= left && box.r <= right && y >= top && y <= bottom && taken.every((t) => clear(t, box));
      };
      const peaks = summits(sx, sy, spot.reach, W, H, unit);
      peaks.sort(spot.big ? (a, b) => b.h - a.h : (a, b) => a.d - b.d);
      // No summit with room: the spot itself, or the nearest free place above or below it.
      const at =
        peaks.find((p) => fits(p.x, p.y)) ??
        [0, 16, -16, 32, -32, 48, -48, 64].map((dy) => ({ x: sx, y: sy + dy })).find((p) => fits(p.x, p.y));
      if (!at) continue;
      taken.push(pinBox(spot.name, spot.big, at.x, at.y));
      pins.push({ name: spot.name, target: spot.target, big: !!spot.big, x: Math.round(at.x), y: Math.round(at.y) });
    }
    this.pins.set(pins);
  }

  /** The map's headlamp follows a mouse or pen, not a finger. */
  private onPointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const rect = this.mapRef?.nativeElement.getBoundingClientRect();
    if (rect) this.gl?.pointer(event.clientX - rect.left, event.clientY - rect.top);
  };

  private onLeave = () => this.gl?.pointer(null);
}

/**
 * The summits within `reach` CSS pixels of a spot on the map, found on a 6px
 * grid: points on land higher than all eight neighbours. `d` is the distance
 * from the spot, `h` the height.
 */
function summits(sx: number, sy: number, reach: number, W: number, H: number, unit: number) {
  const step = 6;
  const n = Math.ceil(reach / step) + 1;
  const size = 2 * n + 1;
  const heights = new Float64Array(size * size);
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const x = sx + (i - n) * step;
      const y = sy + (j - n) * step;
      heights[j * size + i] = terrain((x - W / 2) / unit, (H / 2 - y) / unit);
    }
  }
  const found: { x: number; y: number; h: number; d: number }[] = [];
  for (let j = 1; j < size - 1; j++) {
    for (let i = 1; i < size - 1; i++) {
      const h = heights[j * size + i];
      const d = Math.hypot(i - n, j - n) * step;
      if (d > reach || h < SEA + 0.04) continue;
      let top = true;
      for (let dj = -1; dj <= 1 && top; dj++) {
        for (let di = -1; di <= 1; di++) {
          if ((di || dj) && heights[(j + dj) * size + i + di] >= h) {
            top = false;
            break;
          }
        }
      }
      if (top) found.push({ x: sx + (i - n) * step, y: sy + (j - n) * step, h, d });
    }
  }
  return found;
}
