import { isPlatformServer } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  NgZone,
  OnDestroy,
  Output,
  PLATFORM_ID,
  signal,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { JdMapGlDirective } from './jd-map-gl.directive';
import { Hill, LINES_PER_UNIT, SEA, terrain } from './map-terrain';
import { PinMotion, startPinMotion } from './pin-motion';

/** StartDesk is the biggest pin, then Work and About, then the other projects. */
type Size = 'big' | 'mid' | 'small';
type Pin = { name: string; target: string; size: Size; x: number; y: number };
type Box = { l: number; r: number; t: number; b: number };
/** A pin to place. `reach` is how far, in CSS pixels, it may move from its spot to sit on a summit. */
type Spot = { name: string; target: string; size: Size; reach: number };

/** StartDesk's pin, in the middle of the others. */
const STARTDESK: Spot = { name: 'StartDesk', target: 'projects', size: 'big', reach: 30 };

/**
 * The pins around StartDesk, the other projects first and then Work and About
 * below them: where each label's middle sits from StartDesk's, in CSS pixels.
 * `right` and `down` move a pin further out without shifting the group.
 */
const AROUND: (Spot & { dx: number; dy: number; right?: number; down?: number })[] = [
  { name: 'TopoMap', target: 'topomap', size: 'small', reach: 30, dx: -176, dy: -118 },
  { name: 'janton.dev', target: 'jantondev', size: 'small', reach: 30, dx: 176, dy: -106 },
  { name: 'New Tab Redirect', target: 'redirect', size: 'small', reach: 30, dx: -8, dy: 112 },
  { name: 'Work', target: 'work', size: 'mid', reach: 30, dx: 196, dy: 200, right: 66 },
  { name: 'About', target: 'about', size: 'mid', reach: 30, dx: -124, dy: 236, down: 68 },
];

/**
 * Each size's type, its height and the width of what's around the letters, from
 * jd-hero.component.scss, and its hill: how many contour lines it rises above
 * the ground, and how far it spreads in CSS pixels.
 */
const SIZES: Record<Size, { font: number; mark: number; w: number; h: number; lines: number; spread: number }> = {
  big: { font: 15, mark: 18, w: 53, h: 36, lines: 4, spread: 64 },
  mid: { font: 13, mark: 14, w: 44, h: 30, lines: 3, spread: 54 },
  small: { font: 11.5, mark: 12, w: 39, h: 26, lines: 3, spread: 50 },
};

/** A pin's box around its summit (JetBrains Mono is 0.6em wide, plus 0.06em tracking). */
function pinBox(spot: Spot, x: number, y: number): Box {
  const { font, mark, w, h } = SIZES[spot.size];
  const l = x - mark / 2;
  return { l, r: l + spot.name.length * font * 0.66 + w, t: y - h / 2, b: y + h / 2 };
}

/** How far right of its summit a pin's middle sits. */
function middle(spot: Spot): number {
  const box = pinBox(spot, 0, 0);
  return (box.l + box.r) / 2;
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
  readonly hills = signal<Hill[]>([]);

  private sizes?: ResizeObserver;
  private motion?: PinMotion;

  constructor(
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platform: object,
  ) {}

  ngAfterViewInit(): void {
    // Nothing to measure while the build renders the page's HTML.
    if (isPlatformServer(this.platform)) return;
    const map = this.mapRef?.nativeElement;
    if (!map) return;
    this.zone.runOutsideAngular(() => {
      this.motion = startPinMotion(map);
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
    this.motion?.stop();
  }

  go(target: string, event: Event): void {
    event.preventDefault();
    this.navigate.emit(target);
  }

  /**
   * Places the pins for the map's current size, in the open map right of the
   * copy: StartDesk with the others around it. Each pin takes the highest
   * free summit near its spot, and a hill is raised under it so it stands out.
   */
  private layout(): void {
    const map = this.mapRef?.nativeElement;
    if (!map) return;
    const W = map.clientWidth;
    const H = map.clientHeight;
    const unit = W < 768 ? 420 : 560;
    this.unit.set(unit);
    this.motion?.changed();

    // The copy's lines are shrink-wrapped, so its widest line marks where open map starts.
    const copy = this.copyRef?.nativeElement;
    const lines = copy ? Array.from(copy.children as HTMLCollectionOf<HTMLElement>) : [];
    const left = copy ? copy.offsetLeft + Math.max(...lines.map((l) => l.offsetLeft + l.offsetWidth)) + 56 : W;
    const right = W - 28;
    const top = 112;
    const bottom = H - 96;
    if (W < 1024 || right - left < 412) {
      this.pins.set([]);
      this.hills.set([]);
      return;
    }

    const taken: Box[] = [];
    const pins: Pin[] = [];
    const fits = (spot: Spot, x: number, y: number) => {
      const box = pinBox(spot, x, y);
      return x >= left && box.r <= right && y >= top && y <= bottom && taken.every((t) => clear(t, box));
    };
    // The highest free summit near the spot, else the spot itself or just above or below it.
    const place = (spot: Spot, sx: number, sy: number) => {
      const peaks = summits(sx, sy, spot.reach, W, H, unit);
      peaks.sort((a, b) => b.h - a.h);
      const at =
        peaks.find((p) => fits(spot, p.x, p.y)) ??
        [0, 16, -16, 32, -32].map((dy) => ({ x: sx, y: sy + dy })).find((p) => fits(spot, p.x, p.y));
      if (!at) return undefined;
      taken.push(pinBox(spot, at.x, at.y));
      pins.push({ name: spot.name, target: spot.target, size: spot.size, x: Math.round(at.x), y: Math.round(at.y) });
      return at;
    };

    // The group sits in the middle of the open map, a little wider on big screens and squeezed in on small ones.
    const s = Math.min(1.3, Math.max(1, Math.min((right - left) / 600, (bottom - top) / 690)));
    const group = (k: number) => {
      const boxes = [
        pinBox(STARTDESK, -middle(STARTDESK), 0),
        ...AROUND.map((p) => pinBox(p, p.dx * k - middle(p), p.dy * s)),
      ];
      return {
        l: Math.min(...boxes.map((b) => b.l)),
        r: Math.max(...boxes.map((b) => b.r)),
        t: Math.min(...boxes.map((b) => b.t)),
        b: Math.max(...boxes.map((b) => b.b)),
      };
    };
    const pad = AROUND[0].reach;
    let k = s;
    while (k > 0.6 && group(k).r - group(k).l > right - left - 2 * pad) k -= 0.05;
    const { l, r, t, b } = group(k);
    const cx = (left + right - l - r) / 2;
    const cy = (top + bottom - t - b) / 2;

    const startdesk = place(STARTDESK, cx - middle(STARTDESK), cy);
    if (startdesk) {
      const mx = startdesk.x + middle(STARTDESK);
      for (const p of AROUND) {
        // Never so far that the label runs off the map.
        const x = Math.min(mx + (p.dx + (p.right ?? 0)) * k - middle(p), right - pinBox(p, 0, 0).r);
        const y = Math.min(startdesk.y + (p.dy + (p.down ?? 0)) * s, bottom);
        place(p, x, y);
      }
    }
    this.pins.set(pins);
    this.hills.set(
      pins.map((pin) => {
        const x = (pin.x - W / 2) / unit;
        const y = (H / 2 - pin.y) / unit;
        const { lines, spread } = SIZES[pin.size];
        // Topping out just under a contour line leaves room for the triangle inside the first ring.
        const top = Math.floor((terrain(x, y) - SEA) * LINES_PER_UNIT + lines) + 0.9;
        return { x, y, top: SEA + top / LINES_PER_UNIT, size: spread / unit };
      }),
    );
  }

  /** The map's headlamp and its chips follow a mouse or pen, not a finger. */
  private onPointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const rect = this.mapRef?.nativeElement.getBoundingClientRect();
    if (!rect) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    this.gl?.pointer(x, y);
    this.motion?.pointer(x, y);
  };

  private onLeave = () => {
    this.gl?.pointer(null);
    this.motion?.pointer(null);
  };
}

/**
 * The summits within `reach` CSS pixels of a spot on the map, found on a 6px
 * grid: points on land higher than all eight neighbours. `h` is the height.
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
  const found: { x: number; y: number; h: number }[] = [];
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
      if (top) found.push({ x: sx + (i - n) * step, y: sy + (j - n) * step, h });
    }
  }
  return found;
}
