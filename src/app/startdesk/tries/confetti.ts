/** The page's blues and green, with a few warm ones so it reads as confetti. */
const COLORS = ['#4463ff', '#8ea0ff', '#84ecf6', '#4cc584', '#ffd166', '#ff6b9d', '#ffffff'];
const PIECES = 240;
const SECONDS = 4.2;
const GRAVITY = 900;

type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  turn: number;
  turning: number;
  flip: number;
  flipping: number;
  /** How far it swings from side to side as it comes down. */
  sway: number;
};

const between = (from: number, to: number) => from + Math.random() * (to - from);

/** Thrown up and inward from a bottom corner of the window, the hardest thrown nearly to the top. */
function piece(fromLeft: boolean, width: number, height: number): Piece {
  const rise = Math.sqrt(height) * between(20, 41);
  const across = width * between(0.06, 0.8);
  return {
    x: fromLeft ? -10 : width + 10,
    y: height * between(0.82, 0.95),
    vx: fromLeft ? across : -across,
    vy: -rise,
    width: between(6, 11),
    height: between(9, 16),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    turn: between(0, Math.PI * 2),
    turning: between(-5, 5),
    flip: between(0, Math.PI * 2),
    flipping: between(5, 12),
    sway: between(20, 70),
  };
}

/**
 * Throw confetti over the whole window, once. Nothing for visitors who asked
 * for less motion. Returns a way to clear it early.
 */
export function throwConfetti(doc: Document): () => void {
  const view = doc.defaultView;
  const canvas = doc.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!view || !context || view.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => undefined;

  const width = view.innerWidth;
  const height = view.innerHeight;
  const density = Math.min(view.devicePixelRatio || 1, 2);
  canvas.className = 'sd-confetti';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = width * density;
  canvas.height = height * density;
  canvas.style.cssText = 'position:fixed;inset:0;z-index:60;width:100%;height:100%;pointer-events:none';
  doc.body.append(canvas);

  const pieces = Array.from({ length: PIECES }, (_, i) => piece(i % 2 === 0, width, height));
  let frame = 0;
  let last = 0;
  let age = 0;

  const stop = () => {
    view.cancelAnimationFrame(frame);
    canvas.remove();
  };
  const draw = (now: number) => {
    // A slow frame, or a tab left and come back to, moves it on one step only.
    const step = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    age += step;
    if (age >= SECONDS) {
      stop();
      return;
    }
    context.setTransform(density, 0, 0, density, 0, 0);
    context.clearRect(0, 0, width, height);
    context.globalAlpha = Math.min(1, (SECONDS - age) / 0.8);
    for (const p of pieces) {
      p.vx *= Math.exp(-0.9 * step);
      // Paper soon falls no faster than the air lets it.
      p.vy = Math.min(p.vy + GRAVITY * step, 260);
      p.flip += p.flipping * step;
      p.turn += p.turning * step;
      p.x += (p.vx + (p.vy > 0 ? Math.cos(p.flip / 2) * p.sway : 0)) * step;
      p.y += p.vy * step;
      context.save();
      context.translate(p.x, p.y);
      context.rotate(p.turn);
      context.scale(1, Math.cos(p.flip));
      context.fillStyle = p.color;
      context.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
      context.restore();
    }
    frame = view.requestAnimationFrame(draw);
  };
  frame = view.requestAnimationFrame(draw);
  return stop;
}
