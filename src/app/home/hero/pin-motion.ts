/**
 * Moves the map's chips with the mouse: as it comes near, a chip rises off the
 * map, turns to face it, and its border lights up on that side. The numbers go
 * to the stylesheet as custom properties on each pin (see jd-hero.component.scss).
 */

/** A chip at rest: its middle and half its size, in the map's CSS pixels. */
export type ChipBox = { x: number; y: number; hw: number; hh: number };

/**
 * How a chip answers the mouse. `near` runs from 0 (out of reach) to 1 (on the
 * chip), `tx` and `ty` lean toward the mouse (-1 to 1), and `gx` and `gy` are
 * the lit spot on the border, from the chip's top left corner.
 */
export type ChipPull = { near: number; tx: number; ty: number; gx: number; gy: number };

/** How far from a chip's edge the mouse starts to move it, in CSS pixels. */
export const REACH = 125;
/** The time a chip takes to cover about two thirds of the way, in milliseconds. */
const EASE = 90;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function pullOf(chip: ChipBox, x: number, y: number): ChipPull {
  const dx = x - chip.x;
  const dy = y - chip.y;
  // From the chip's edge, so wide and short chips feel the same all the way around.
  const away = Math.hypot(Math.max(0, Math.abs(dx) - chip.hw), Math.max(0, Math.abs(dy) - chip.hh));
  const t = clamp(1 - away / REACH, 0, 1);
  const near = t * t * (3 - 2 * t);
  return {
    near,
    tx: (dx / (Math.abs(dx) + chip.hw)) * near,
    ty: (dy / (Math.abs(dy) + chip.hh)) * near,
    // Kept by the chip, so the light sits on the edge that faces the mouse.
    gx: clamp(dx + chip.hw, -6, 2 * chip.hw + 6),
    gy: clamp(dy + chip.hh, -6, 2 * chip.hh + 6),
  };
}

export type PinMotion = {
  /** Call when pins were added, removed or moved. */
  changed(): void;
  /** The mouse's spot on the map, in CSS pixels; null once it has left. */
  pointer(x: number | null, y?: number): void;
  stop(): void;
};

type Chip = { pin: HTMLElement; box: ChipBox; now: ChipPull };

/** Runs a frame loop only while a chip is still on its way. */
export function startPinMotion(map: HTMLElement): PinMotion {
  let chips: Chip[] = [];
  let stale = true;
  let at: { x: number; y: number } | null = null;
  let frame = 0;
  let last = 0;

  const measure = () => {
    stale = false;
    const origin = map.getBoundingClientRect();
    const before = new Map(chips.map((c) => [c.pin, c.now]));
    chips = Array.from(map.querySelectorAll<HTMLElement>('.jd-pin')).flatMap((pin) => {
      const chip = pin.querySelector<HTMLElement>('.jd-pin-chip');
      if (!chip || !chip.offsetWidth) return [];
      // The pin and the chip's own box never move, only what's drawn in it.
      const rect = chip.getBoundingClientRect();
      const hw = rect.width / 2;
      const hh = rect.height / 2;
      const box = { x: rect.left - origin.left + hw, y: rect.top - origin.top + hh, hw, hh };
      return [{ pin, box, now: before.get(pin) ?? { near: 0, tx: 0, ty: 0, gx: hw, gy: hh } }];
    });
  };

  const step = (time: number) => {
    frame = 0;
    if (stale) measure();
    const k = 1 - Math.exp(-clamp(time - last, 1, 100) / EASE);
    last = time;
    let moving = false;
    for (const { pin, box, now } of chips) {
      const to = at ? pullOf(box, at.x, at.y) : { ...now, near: 0, tx: 0, ty: 0 };
      if (!now.near && !to.near) continue;
      // Unlit, so the light can start where the mouse is.
      if (now.near < 0.02) [now.gx, now.gy] = [to.gx, to.gy];
      let left = 0;
      for (const key of ['near', 'tx', 'ty', 'gx', 'gy'] as const) {
        now[key] += (to[key] - now[key]) * k;
        left = Math.max(left, Math.abs(to[key] - now[key]) / (key === 'gx' || key === 'gy' ? 100 : 1));
      }
      if (left < 0.003) Object.assign(now, to);
      else moving = true;
      pin.style.setProperty('--near', now.near.toFixed(3));
      pin.style.setProperty('--tx', now.tx.toFixed(3));
      pin.style.setProperty('--ty', now.ty.toFixed(3));
      pin.style.setProperty('--gx', `${now.gx.toFixed(1)}px`);
      pin.style.setProperty('--gy', `${now.gy.toFixed(1)}px`);
    }
    if (moving) frame = requestAnimationFrame(step);
  };
  const request = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  return {
    changed() {
      stale = true;
      if (at) request();
    },
    pointer(x, y = 0) {
      at = x === null ? null : { x, y };
      request();
    },
    stop() {
      cancelAnimationFrame(frame);
    },
  };
}
