/**
 * The hero's terrain: a made-up stretch of shoreline, water to the west and
 * hills rising to the east. The same height function runs in the map's shader
 * (GLSL) and here in TypeScript, so the summit pins sit on the peaks drawn on
 * screen.
 *
 * World units: 1 unit = the map's `unit` in CSS pixels, centered on the map, y up.
 */

/** Where the land meets the water, in raw terrain height. */
export const SEA = -0.06;
/** Contour lines per unit of raw height. */
export const LINES_PER_UNIT = 26;

/**
 * A hill raised under a pin, so its triangle stands on a summit with contour
 * rings around it: its middle in world units, the height of its top (raw), and
 * how far it spreads. It blends into the terrain around it.
 */
export type Hill = { x: number; y: number; top: number; size: number };
/** The most hills the shader draws. */
export const MAX_HILLS = 6;

/** GLSL for the same terrain, with the hills raised on it; expects `fbm` from the shader prelude. */
export const TERRAIN_GLSL = `
const float SEA = ${SEA.toFixed(4)};
const float LINES = ${LINES_PER_UNIT.toFixed(1)};
uniform vec4 hills[${MAX_HILLS}];
float terrain(vec2 p) {
  vec2 w = vec2(fbm(p * .9 + vec2(1.7, 9.2)), fbm(p * .9 + vec2(8.3, 2.8)));
  float h = fbm(p * 1.5 + w * 1.2 + vec2(3.1, 0.)) + p.x * .28 + .05;
  for (int i = 0; i < ${MAX_HILLS}; i++) {
    vec4 hill = hills[i];
    if (hill.w > 0.) {
      // The terrain's own warp keeps the rings from being perfect circles.
      vec2 d = (p - hill.xy) / hill.w * (1. + 1.4 * w);
      float q = dot(d, d);
      h = mix(h, hill.z - .07 * q, exp(-q));
    }
  }
  return h;
}`;

/** Raw terrain height at a world point, without the hills (sea level is `SEA`). */
export function terrain(x: number, y: number): number {
  const w0 = fbm(x * 0.9 + 1.7, y * 0.9 + 9.2);
  const w1 = fbm(x * 0.9 + 8.3, y * 0.9 + 2.8);
  return fbm(x * 1.5 + w0 * 1.2 + 3.1, y * 1.5 + w1 * 1.2) + x * 0.28 + 0.05;
}

// ---- The noise, written to match the shader's prelude line for line ----

const fract = (v: number) => v - Math.floor(v);

function hash(x: number, y: number): number {
  let qx = fract(x * 0.1031);
  let qy = fract(y * 0.1031);
  let qz = fract(x * 0.1031);
  const d = qx * (qy + 33.33) + qy * (qz + 33.33) + qz * (qx + 33.33);
  qx += d;
  qy += d;
  qz += d;
  return fract((qx + qy) * qz);
}

function grad(ix: number, iy: number, fx: number, fy: number): number {
  const a = hash(ix, iy) * 6.2831853;
  return Math.cos(a) * fx + Math.sin(a) * fy;
}

function noise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = grad(ix, iy, fx, fy);
  const b = grad(ix + 1, iy, fx - 1, fy);
  const c = grad(ix, iy + 1, fx, fy - 1);
  const d = grad(ix + 1, iy + 1, fx - 1, fy - 1);
  const ab = a + (b - a) * ux;
  const cd = c + (d - c) * ux;
  return ab + (cd - ab) * uy;
}

function fbm(x: number, y: number): number {
  let v = 0;
  let a = 0.5;
  for (let i = 0; i < 4; i++) {
    v += a * noise(x, y);
    // p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.1 (GLSL matrices are column-major)
    const nx = 1.6 * x - 1.2 * y + 7.1;
    const ny = 1.2 * x + 1.6 * y + 7.1;
    x = nx;
    y = ny;
    a *= 0.5;
  }
  return v;
}
