/**
 * The guided tour of Joe's desktop: a pointer that glides over the live demo
 * and works the real app, scene by scene, while the visitor watches. The
 * demo's own helper (winstart src/demo/tour.ts, as `window.startdeskTour`)
 * turns each move into the events a mouse would send; this side draws the
 * pointer, keeps the time and runs the script. Pausing freezes the clock;
 * the visitor's first click or key press in the demo hands it over.
 */

/** A box in the demo's viewport, in CSS pixels. */
export type TourRect = { left: number; top: number; width: number; height: number };

/** Something on the demo's screen, found by what it shows (winstart's TourTarget). */
export type TourTarget =
  | { card: string }
  | { tile: readonly [col: number, row: number] }
  | { menu: string }
  | { window: string; close?: boolean }
  | { row: string }
  | { wallpaper: string }
  | { uiMode: 'system' | 'light' | 'dark' };

export type TourKey = {
  key: string;
  code?: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
};

/** What the demo exposes for the tour once it has painted (winstart's DemoTour). */
export interface DemoTour {
  locate(target: TourTarget): TourRect | null;
  isSelected(target: { card: string }): boolean;
  acted(): boolean;
  move(x: number, y: number): void;
  press(x: number, y: number, button?: 0 | 2): void;
  release(x: number, y: number, button?: 0 | 2): void;
  dragStart(x: number, y: number): boolean;
  dragMove(x: number, y: number): void;
  dragEnd(x: number, y: number, drop?: boolean): boolean;
  key(init: TourKey): void;
  typeChar(char: string): void;
  scrollTo(target: TourTarget): boolean;
  tidy(): void;
  leave(): void;
  play(onTakeover: () => void): void;
  stop(): void;
  isApple(): boolean;
}

export type TourPoint = { x: number; y: number };

/**
 * Where the pointer aims: a target's middle, a point inside it (`fx`, `fy`
 * from 0 to 1, then `dx`, `dy` in pixels), or a point in the demo.
 */
export type Aim = TourTarget | TourPoint | { of: TourTarget; fx?: number; fy?: number; dx?: number; dy?: number };

/**
 * A key press as the script writes it: `mod` is Ctrl, or ⌘ on a Mac. A
 * shortcut shows as keycaps beside the pointer; `quiet` keys (Enter after
 * typing a name) don't.
 */
export type KeyPress = { key: string; code?: string; mod?: boolean; shift?: boolean; quiet?: boolean };

/** What a scene can do. Every step waits while the tour is paused and throws once it's stopped. */
export interface TourActions {
  /** Glide to a target. */
  moveTo(aim: Aim, ms?: number): Promise<void>;
  click(aim?: Aim): Promise<void>;
  rightClick(aim?: Aim): Promise<void>;
  /** Press, glide with the button held, let go: a selection box. */
  boxSelect(from: Aim, to: Aim): Promise<void>;
  /** Drag what's at `from` and drop it at `to`; true when it was taken. */
  drag(from: Aim, to: Aim): Promise<boolean>;
  press(key: KeyPress): Promise<void>;
  /** Type into the focused field, a letter at a time. */
  type(text: string): Promise<void>;
  /** Scroll a target's own scroller until it's in the middle. */
  scrollTo(target: TourTarget): Promise<void>;
  rest(ms: number): Promise<void>;
  /** Wait until a target is on screen and has stopped moving (a window opening, say). */
  waitFor(target: TourTarget, ms?: number): Promise<TourRect>;
  /** Where a target is now, or null. */
  find(target: TourTarget): TourRect | null;
  isSelected(card: string): boolean;
}

export type TourScene = { name: string; run(t: TourActions): Promise<void> };

/** What the tour needs from the demo window around it. */
export interface TourHost {
  /** The pointer, positioned in the browser frame. */
  pointer: HTMLElement;
  /** Where the demo's viewport starts in the frame. */
  origin(): TourPoint;
  /** The demo's helper, or null while no desk is on show. */
  demo(): DemoTour | null;
  /** The tour started, paused, or ended: redraw the controls. */
  changed(): void;
  /** Load a fresh desk; resolves once it has painted and faded in. */
  reload(): Promise<void>;
}

/** Thrown into a running scene when the tour stops or the visitor takes over. */
class Stopped extends Error {}

/** Why the clock is held: the visitor paused it, or the demo is out of sight. */
type Hold = 'user' | 'view' | 'hidden';

export type TourState = 'idle' | 'playing' | 'paused';

/** Where the pointer comes in from: just below the desk's lower right. */
const START: TourPoint = { x: 1500, y: 1010 };
const KEYCAP_MS = 1300;
/** The rest after the last scene, before the desk fades back to fresh. */
const REST_BEFORE_LOOP_MS = 2600;
const HIDE_BEFORE_LOOP_MS = 600;

/** Smooth start and stop, the way a hand moves (the minimum-jerk profile). */
function easeHand(t: number): number {
  return t * t * t * (10 - 15 * t + 6 * t * t);
}

/** How long a glide over `distance` pixels takes. */
function glideMs(distance: number): number {
  return Math.min(1100, Math.max(380, 300 + distance * 0.5));
}

export class SdTour {
  state: TourState = 'idle';
  /** The scene playing, or the one to play next. */
  scene = 0;

  private holds = new Set<Hold>();
  /** A run is under way: a scene, or the rest before the loop. */
  private active = false;
  /** A fresh desk is loading for a restart. */
  private reloading = false;
  /** The visitor broke in: Play tidies up and carries on from this scene. */
  private resumeAt: number | null = null;
  private runId = 0;
  private clock = 0;
  private lastFrame: number | null = null;
  private raf = 0;
  private waiters: (() => void)[] = [];

  private x = START.x;
  private y = START.y;
  private shown = false;
  private bend = 1;
  private typing = 0;

  constructor(
    private host: TourHost,
    private scenes: readonly TourScene[],
  ) {}

  /**
   * Plays: on from where it paused, on with the next scene once the visitor
   * has clicked around, or from the top (on a fresh desk if the visitor has
   * been at this one).
   */
  play(): void {
    if (this.state === 'playing') return;
    this.holds.delete('user');
    if (this.reloading) {
      this.setState('playing');
      return;
    }
    const demo = this.demo();
    if (!demo) return;
    if (this.resumeAt !== null) {
      const from = this.resumeAt;
      this.resumeAt = null;
      demo.tidy();
      if (from < this.scenes.length) void this.run(from);
      else void this.restart();
      return;
    }
    if (this.state === 'paused' && this.active) {
      this.setState('playing');
      demo.play(this.onTakeover);
      this.resumeClock();
      return;
    }
    if (demo.acted()) void this.restart();
    else void this.run(0);
  }

  /** Freezes the tour where it is; the pointer stays put. */
  pause(): void {
    if (this.state !== 'playing') return;
    this.holds.add('user');
    this.setState('paused');
  }

  /** The visitor clicked or pressed a key in the demo or its frame. */
  takeover(): void {
    if (this.state === 'idle') return;
    // The scene the visitor broke into is left behind.
    this.resumeAt = this.active ? Math.min(this.scene + 1, this.scenes.length) : 0;
    this.holds.add('user');
    this.abort();
    this.demo()?.stop();
    this.hidePointer();
    this.setState('paused');
  }

  /** Starts over on a fresh desk. */
  async restart(): Promise<void> {
    this.abort();
    this.demo()?.stop();
    this.hidePointer();
    this.holds.delete('user');
    this.resumeAt = null;
    this.scene = 0;
    this.x = START.x;
    this.y = START.y;
    this.setState('playing');
    const id = this.runId;
    this.reloading = true;
    try {
      await this.host.reload();
    } finally {
      if (id === this.runId) this.reloading = false;
    }
    if (id !== this.runId) return;
    if (this.demo()?.acted()) {
      // The visitor reached in while the desk loaded: it's theirs.
      this.resumeAt = 0;
      this.holds.add('user');
      this.setState('paused');
      return;
    }
    void this.run(0);
  }

  /** The demo is out of sight (or back): hold the clock without pausing. */
  hold(reason: Exclude<Hold, 'user'>, on: boolean): void {
    if (on) this.holds.add(reason);
    else this.holds.delete(reason);
    if (!on) this.resumeClock();
  }

  /** Stops for good: another desk opened, or the page is going. */
  stop(): void {
    this.abort();
    this.demo()?.stop();
    this.hidePointer();
    this.holds.delete('user');
    this.resumeAt = null;
    this.reloading = false;
    this.scene = 0;
    this.x = START.x;
    this.y = START.y;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.setState('idle');
  }

  // ---------- Running scenes ----------

  private demo(): DemoTour | null {
    return this.host.demo();
  }

  private onTakeover = () => this.takeover();

  private async run(from: number): Promise<void> {
    const id = ++this.runId;
    if (!this.demo()) {
      this.stop();
      return;
    }
    this.active = true;
    if (!this.holds.has('user')) this.setState('playing');
    this.resumeClock();
    try {
      for (this.scene = from; this.scene < this.scenes.length; this.scene += 1) {
        const demo = this.need();
        demo.play(this.onTakeover);
        try {
          await this.scenes[this.scene].run(this.actions);
        } catch (error) {
          if (error instanceof Stopped || id !== this.runId) return;
          // A scene that can't find what it needs (the visitor moved it, say) is skipped.
          console.warn(`StartDesk tour: skipped "${this.scenes[this.scene].name}"`, error);
          demo.tidy();
        }
        if (id !== this.runId) return;
      }
      await this.wait(REST_BEFORE_LOOP_MS);
      this.hidePointer();
      await this.wait(HIDE_BEFORE_LOOP_MS);
    } catch {
      return;
    } finally {
      if (id === this.runId) this.active = false;
    }
    if (id === this.runId) void this.restart();
  }

  /** Ends the run under way: every step waiting on the clock throws Stopped. */
  private abort(): void {
    this.runId += 1;
    this.active = false;
    const waiters = this.waiters;
    this.waiters = [];
    waiters.forEach((wake) => wake());
  }

  private setState(state: TourState): void {
    if (this.state === state) return;
    this.state = state;
    this.host.changed();
  }

  // ---------- The clock: runs only while playing and in sight ----------

  private get running(): boolean {
    return this.state === 'playing' && this.holds.size === 0;
  }

  private resumeClock(): void {
    if (this.raf || !this.running || this.waiters.length === 0) return;
    this.lastFrame = null;
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.raf = 0;
    const waiters = this.waiters;
    if (!this.running || waiters.length === 0) {
      this.lastFrame = null;
      return;
    }
    if (this.lastFrame !== null) {
      // A long gap (a busy frame) counts as a short one, so nothing jumps.
      this.clock += Math.min(now - this.lastFrame, 50);
    }
    this.lastFrame = now;
    this.waiters = [];
    waiters.forEach((wake) => wake());
    // What they do next asks for the next frame once this frame's promises settle.
    this.raf = requestAnimationFrame(this.tick);
  };

  /** The next frame of tour time; throws once the run that asked has ended. */
  private frame(): Promise<void> {
    const id = this.runId;
    return new Promise((resolve, reject) => {
      this.waiters.push(() => (id === this.runId ? resolve() : reject(new Stopped())));
      this.resumeClock();
    });
  }

  private async wait(ms: number): Promise<void> {
    const until = this.clock + ms;
    while (this.clock < until) await this.frame();
  }

  /** Calls `step` with progress from 0 to 1 over `ms` of tour time. */
  private async tween(ms: number, step: (progress: number) => void): Promise<void> {
    const start = this.clock;
    for (;;) {
      const progress = Math.min(1, (this.clock - start) / ms);
      step(progress);
      if (progress >= 1) return;
      await this.frame();
    }
  }

  // ---------- The pointer ----------

  private place(x: number, y: number): void {
    this.x = x;
    this.y = y;
    const origin = this.host.origin();
    this.host.pointer.style.transform = `translate3d(${origin.x + x}px, ${origin.y + y}px, 0)`;
  }

  private showPointer(): void {
    if (this.shown) return;
    this.shown = true;
    this.place(this.x, this.y);
    this.host.pointer.classList.add('is-shown');
  }

  private hidePointer(): void {
    this.shown = false;
    this.host.pointer.classList.remove('is-shown', 'is-down');
    this.host.pointer.querySelector('.sd-tour-keys')?.classList.remove('is-shown');
    this.demo()?.leave();
  }

  /** A soft ring where the pointer clicks. */
  private ring(): void {
    const ring = document.createElement('span');
    ring.className = 'sd-tour-ring';
    ring.addEventListener('animationend', () => ring.remove());
    this.host.pointer.append(ring);
  }

  /** Shows a shortcut beside the pointer, as keycaps. */
  private keycaps(labels: string[]): void {
    const caps = this.host.pointer.querySelector<HTMLElement>('.sd-tour-keys');
    if (!caps) return;
    caps.replaceChildren(
      ...labels.map((label) => {
        const cap = document.createElement('kbd');
        cap.textContent = label;
        return cap;
      }),
    );
    caps.classList.add('is-shown');
    const hide = () => caps.classList.remove('is-shown');
    this.wait(KEYCAP_MS).then(hide, hide);
  }

  // ---------- Actions for scenes ----------

  private need(): DemoTour {
    const demo = this.demo();
    if (!demo) throw new Stopped();
    return demo;
  }

  private find(target: TourTarget): TourRect | null {
    return this.demo()?.locate(target) ?? null;
  }

  private point(aim: Aim): TourPoint {
    if ('x' in aim && 'y' in aim) return { x: aim.x, y: aim.y };
    const { of, fx = 0.5, fy = 0.5, dx = 0, dy = 0 } = 'of' in aim ? aim : { of: aim };
    const rect = this.find(of);
    if (!rect) throw new Error(`Not on screen: ${JSON.stringify(of)}`);
    return { x: rect.left + rect.width * fx + dx, y: rect.top + rect.height * fy + dy };
  }

  /** Glides along a gentle curve; `each` hears every point on the way. */
  private async glide(to: TourPoint, ms: number | undefined, each: (x: number, y: number) => void): Promise<void> {
    this.showPointer();
    const from = { x: this.x, y: this.y };
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 1) {
      this.place(to.x, to.y);
      each(to.x, to.y);
      return;
    }
    // Curve a little to one side, alternating, as a wrist does; short hops (along a menu) go straight.
    this.bend = -this.bend;
    const lift = distance < 160 ? 0 : Math.min(distance * 0.12, 70) * this.bend;
    const nx = -dy / distance;
    const ny = dx / distance;
    const c1 = { x: from.x + dx / 3 + nx * lift, y: from.y + dy / 3 + ny * lift };
    const c2 = { x: from.x + (2 * dx) / 3 + nx * lift, y: from.y + (2 * dy) / 3 + ny * lift };
    await this.tween(ms ?? glideMs(distance), (progress) => {
      const t = easeHand(progress);
      const u = 1 - t;
      const x = u * u * u * from.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * to.x;
      const y = u * u * u * from.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * to.y;
      this.place(x, y);
      each(x, y);
    });
  }

  private async pressAt(button: 0 | 2): Promise<void> {
    await this.wait(110);
    this.host.pointer.classList.add('is-down');
    this.ring();
    this.need().press(this.x, this.y, button);
    await this.wait(button === 2 ? 120 : 90);
  }

  private async releaseAt(button: 0 | 2): Promise<void> {
    this.host.pointer.classList.remove('is-down');
    this.need().release(this.x, this.y, button);
    await this.wait(140);
  }

  readonly actions: TourActions = {
    moveTo: async (aim, ms) => {
      const hover = (x: number, y: number) => this.need().move(x, y);
      await this.glide(this.point(aim), ms, hover);
      // A target that moved on the way (a window still settling) gets a short correction.
      const to = this.point(aim);
      if (Math.hypot(to.x - this.x, to.y - this.y) > 3) await this.glide(to, 220, hover);
    },
    click: async (aim) => {
      if (aim) await this.actions.moveTo(aim);
      await this.pressAt(0);
      await this.releaseAt(0);
    },
    rightClick: async (aim) => {
      if (aim) await this.actions.moveTo(aim);
      await this.pressAt(2);
      await this.releaseAt(2);
    },
    boxSelect: async (from, to) => {
      await this.actions.moveTo(from);
      await this.pressAt(0);
      const end = this.point(to);
      const distance = Math.hypot(end.x - this.x, end.y - this.y);
      await this.glide(end, glideMs(distance) * 1.3, (x, y) => this.need().move(x, y));
      await this.wait(180);
      await this.releaseAt(0);
    },
    drag: async (from, to) => {
      await this.actions.moveTo(from);
      await this.wait(110);
      this.host.pointer.classList.add('is-down');
      if (!this.need().dragStart(this.x, this.y)) {
        this.host.pointer.classList.remove('is-down');
        throw new Error('Nothing to drag there');
      }
      await this.wait(180);
      const end = this.point(to);
      const distance = Math.hypot(end.x - this.x, end.y - this.y);
      await this.glide(end, glideMs(distance) * 1.35, (x, y) => this.need().dragMove(x, y));
      // Hold over the drop a moment, so it lights up.
      await this.wait(300);
      this.host.pointer.classList.remove('is-down');
      const taken = this.need().dragEnd(this.x, this.y);
      await this.wait(220);
      return taken;
    },
    press: async ({ key, code, mod, shift, quiet }) => {
      const apple = this.need().isApple();
      if (!quiet) {
        this.keycaps([
          ...(mod ? [apple ? '⌘' : 'Ctrl'] : []),
          ...(shift ? ['Shift'] : []),
          key === 'Escape' ? 'Esc' : key.length === 1 ? key.toUpperCase() : key,
        ]);
        await this.wait(220);
      }
      this.need().key({ key, code, ctrlKey: !!mod && !apple, metaKey: !!mod && apple, shiftKey: !!shift });
      await this.wait(260);
    },
    type: async (text) => {
      for (const char of text) {
        this.need().typeChar(char);
        // Not quite even, as fingers aren't.
        this.typing = (this.typing + 2) % 5;
        await this.wait(char === ' ' ? 150 : 82 + this.typing * 15);
      }
    },
    scrollTo: async (target) => {
      this.need().scrollTo(target);
      await this.wait(700);
    },
    rest: (ms) => this.wait(ms),
    waitFor: async (target, ms = 3000) => {
      const until = this.clock + ms;
      let last: TourRect | null = null;
      for (;;) {
        const rect = this.find(target);
        if (
          rect &&
          last &&
          Math.abs(rect.left - last.left) < 0.5 &&
          Math.abs(rect.top - last.top) < 0.5 &&
          Math.abs(rect.width - last.width) < 0.5 &&
          Math.abs(rect.height - last.height) < 0.5
        ) {
          return rect;
        }
        last = rect;
        if (this.clock >= until) throw new Error(`Never showed: ${JSON.stringify(target)}`);
        await this.frame();
      }
    },
    find: (target) => this.find(target),
    isSelected: (card) => this.demo()?.isSelected({ card }) ?? false,
  };
}
