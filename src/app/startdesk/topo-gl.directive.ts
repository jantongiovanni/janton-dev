import { isPlatformServer } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID } from '@angular/core';

/**
 * Topographic background effects for the StartDesk page, drawn with WebGL.
 *
 * - `hero`: two contour-mapped islands in the top-right and bottom-left
 *   corners of the hero, drifting slowly and leaning toward the pointer.
 * - `dither`: contour lines printed as an ordered dither in the top corners.
 * - `contour`: a pool of contour lines in an elliptical spotlight.
 * - `glow`: a low glow of contour lines rising from the bottom edge.
 *
 * Every canvas renders at most 1.5x device pixels, pauses while offscreen,
 * draws one still frame for reduced motion, and stays hidden (the page's flat
 * background shows) if WebGL is unavailable.
 */
export type TopoVariant = 'hero' | 'dither' | 'contour' | 'glow';

@Directive({
  selector: 'canvas[sdTopoGl]',
  standalone: true,
  host: { class: 'gl', 'aria-hidden': 'true' },
})
export class TopoGlDirective implements AfterViewInit, OnDestroy {
  @Input('sdTopoGl') variant: TopoVariant = 'hero';
  /** Hero only: an element whose top edge marks the bottom of the hero's open area. */
  @Input() sdTopoEdge?: HTMLElement;

  private stop?: () => void;

  constructor(
    private el: ElementRef<HTMLCanvasElement>,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platform: object,
  ) {}

  ngAfterViewInit(): void {
    // The build renders the page's HTML without a canvas to draw on.
    if (isPlatformServer(this.platform)) return;
    this.zone.runOutsideAngular(() => {
      this.stop = startTopo(this.el.nativeElement, this.variant, this.sdTopoEdge);
    });
  }

  ngOnDestroy(): void {
    this.stop?.();
  }
}

const PRELUDE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;
uniform float t;
const vec3 BG = vec3(.047, .047, .055);
const vec3 BLUE = vec3(.267, .388, 1.);
const vec3 PALE = vec3(.80, .83, .96);
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec2 grad(vec2 i) {
  float a = hash(i) * 6.2831853;
  return vec2(cos(a), sin(a));
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6. - 15.) + 10.);
  float a = dot(grad(i), f);
  float b = dot(grad(i + vec2(1., 0.)), f - vec2(1., 0.));
  float c = dot(grad(i + vec2(0., 1.)), f - vec2(0., 1.));
  float d = dot(grad(i + 1.), f - 1.);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.1;
    a *= .5;
  }
  return v;
}
// Anti-aliased lines where L crosses a whole number, about 2w pixels wide.
float lines(float L, float w) {
#ifdef HAS_DERIV
  float fw = max(fwidth(L), 1e-4);
#else
  float fw = .06;
#endif
  float d = abs(fract(L - .5) - .5) / fw;
  return 1. - smoothstep(w - .75, w + .75, d);
}
`;

const HERO = `
uniform float vis;
uniform vec2 ptr;
// Height of one island above sea level (0): rises inland from its coast.
float island(vec2 P, vec2 c, float R, float sc, float seed) {
  vec2 q = (P - c) / sc;
  float d = length(q) - R;
  float base = .95 * (1. - exp(d * 4.));
  if (d > .6) return base - .4;
  vec2 w = vec2(fbm(q * 1.3 + seed + vec2(t * .028, -t * .02)),
                fbm(q * 1.3 - seed + vec2(-t * .022, t * .026)));
  float n = fbm(q * 2.3 + w * 1.2 + seed * 1.7 + vec2(0., t * .012));
  return base + n * 1.05;
}
void main() {
  vec2 f = gl_FragCoord.xy;
  vec2 P = (f - vec2(.5 * r.x, r.y - .5 * vis)) / vis;
  float A = r.x / vis, sc = clamp(A / 1.8, .45, 1.);
  vec2 d1 = vec2(sin(t * .11), cos(t * .09)) * .02 * sc + ptr * .035 * sc;
  vec2 d2 = vec2(cos(t * .1 + 1.), sin(t * .08)) * .02 * sc + ptr * .035 * sc;
  // Narrow screens push the islands further into the corners, away from the copy.
  float o = .35 * sc + .14 * (1. - sc);
  float e1 = island(P - d1, vec2(.5 * A + o, .5 + o), .9, sc, 1.7);
  float e2 = island(P - d2, vec2(-.5 * A - o, -.5 - o), .92, sc, 6.3);
  float e = max(e1, e2);
  float L = e * (7. + 8. * sc);
  float land = smoothstep(-.012, .012, e);
  float h = max(e, 0.);
  float ln = lines(L, .55);
  float lx = lines(L / 5., .8);
  vec3 col = BG;
  // Offshore: a faint halo and soundings that fade out to sea.
  float sea = 1. - land;
  col += BLUE * exp(min(e, 0.) * 3.) * sea * .045;
  col += BLUE * ln * exp(min(e, 0.) * 3.6) * sea * .2;
  // Land: deep navy, lit at the coast, with contour lines.
  vec3 ground = mix(vec3(.052, .058, .1), vec3(.075, .085, .15), exp(-h * 1.6));
  col = mix(col, ground, land);
#ifdef HAS_DERIV
  vec2 g = vec2(dFdx(e), dFdy(e)) * vis / sc;
  float shade = dot(normalize(vec3(-g, 18.)), normalize(vec3(-.55, .6, .58)));
  col *= mix(1., .7 + .55 * shade, land);
#endif
  col += BLUE * ln * land * (.2 + .32 * exp(-h * .9));
  col = mix(col, PALE, lx * land * (.26 + .34 * exp(-h * .8)));
  col += PALE * exp(-abs(e) * 30.) * .1;
  // Keep it a background: quieter overall, and quieter still on phones.
  col = BG + (col - BG) * mix(.5, .82, smoothstep(.5, .95, sc));
  col += (hash(f + fract(t) * 91.) - .5) * (.012 + .03 * land);
  gl_FragColor = vec4(col, 1.);
}`;

const DITHER = `
uniform float c;
// Ordered (Bayer) dither threshold for a cell, 8x8.
float b2(vec2 a) { a = mod(floor(a), 2.); return mod(2. * a.x + 3. * a.y, 4.) * .25; }
float b8(vec2 a) { return b2(a) + b2(a * .5) * .25 + b2(a * .25) * .0625; }
float terrain(vec2 q) {
  vec2 w = vec2(fbm(q + vec2(t * .02, t * .012)), fbm(q + vec2(5.2, 1.3) - vec2(t * .015, 0.)));
  return fbm(q * 1.2 + w * 1.4 + vec2(-t * .025, t * .014));
}
void main() {
  vec2 cell = floor(gl_FragCoord.xy / c);
  float k = 1.7 / r.y;
  vec2 q = (cell + .5) * c * k;
  float e = terrain(q);
  float ex = terrain(q + vec2(c * k, 0.)), ey = terrain(q + vec2(0., c * k));
  float N = 10.;
  float g = length(vec2(ex - e, ey - e)) * N + 1e-4;
  float L = e * N;
  float dl = abs(fract(L - .5) - .5) / g;
  float di = abs(fract(L / 5. - .5) - .5) * 5. / g;
  vec2 s = gl_FragCoord.xy / r;
  float m = max(smoothstep(.8, .02, s.x) * smoothstep(.4, .96, s.y),
                smoothstep(.7, 1., s.x) * smoothstep(.42, 1., s.y) * .9);
  // Terraces: each band between two contours fades up to its upper line.
  float terrace = fract(L) * .7 + (1. - smoothstep(.3, 1.4, dl)) * .45;
  float v = terrace * m;
  float w = (1. - smoothstep(.4, 1.7, di)) * m;
  float d = b8(cell);
  float blue = step(d + .03, v * .9);
  float white = step(d + .03, w * .9 - .1);
  vec3 col = mix(BG, BLUE, blue * .42);
  col = mix(col, vec3(.925, .925, .937), white * .42);
  gl_FragColor = vec4(col, 1.);
}`;

const CONTOUR = `
void main() {
  vec2 p = (gl_FragCoord.xy - .5 * r) / r.y;
  float tt = t * .25 + 11.;
  vec2 w = vec2(fbm(p * 1.8 + vec2(0., tt * .3)), fbm(p * 1.8 + vec2(4.3, -tt * .27)));
  float e = fbm(p * 2. + w * 1.4 + vec2(tt * .1, 0.));
  float L = e * 13.;
  float ln = lines(L, .55);
  float lx = lines(L / 5., .85);
  vec2 k = p * vec2(.78, 1.85);
  float m = exp(-dot(k, k) * 2.4);
  vec3 col = BG + BLUE * (.22 * m + ln * m * .55);
  col = mix(col, PALE, lx * m * .4);
  col += (hash(gl_FragCoord.xy + fract(t * 7.) * 91.) - .5) * .03;
  gl_FragColor = vec4(col, 1.);
}`;

const GLOW = `
void main() {
  vec2 p = (gl_FragCoord.xy - vec2(.5 * r.x, 0.)) / r.y;
  float tt = t * .2 + 4.;
  vec2 w = vec2(fbm(p * 1.4 + vec2(0., tt * .25)), fbm(p * 1.4 + vec2(2.7, -tt * .22)));
  float e = fbm(p * 1.6 + w * 1.3 + vec2(tt * .08, 0.));
  float L = e * 12.;
  vec2 k = p * vec2(.62, 1.5);
  float m = exp(-dot(k, k) * 2.6);
  vec3 col = vec3(.039, .039, .047) + BLUE * m * .17;
  col += BLUE * lines(L, .55) * m * .3;
  col = mix(col, PALE, lines(L / 5., .8) * m * .14);
  col += (hash(gl_FragCoord.xy + fract(t * 7.) * 91.) - .5) * .02;
  gl_FragColor = vec4(col, 1.);
}`;

type DrawHook = (gl: WebGLRenderingContext, program: WebGLProgram) => void;

function startTopo(canvas: HTMLCanvasElement, variant: TopoVariant, edge?: HTMLElement): () => void {
  switch (variant) {
    case 'dither': {
      let cell: WebGLUniformLocation | null = null;
      return runShader(canvas, DITHER, {
        beforeDraw: (gl, program) => {
          cell ??= gl.getUniformLocation(program, 'c');
          gl.uniform1f(cell, Math.max(2, Math.round((3 * canvas.width) / Math.max(1, canvas.clientWidth))));
        },
      });
    }
    case 'contour':
      return runShader(canvas, CONTOUR, {});
    case 'glow':
      return runShader(canvas, GLOW, {});
    default:
      return startHero(canvas, edge);
  }
}

/** The hero islands follow the pointer a little, eased so they drift rather than jump. */
function startHero(canvas: HTMLCanvasElement, edge?: HTMLElement): () => void {
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  const onPointer = (event: PointerEvent) => {
    targetX = (event.clientX / window.innerWidth) * 2 - 1;
    targetY = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  let vis: WebGLUniformLocation | null = null;
  let ptr: WebGLUniformLocation | null = null;
  const stop = runShader(canvas, HERO, {
    fps: 30,
    beforeDraw: (gl, program) => {
      x += (targetX - x) * 0.05;
      y += (targetY - y) * 0.05;
      vis ??= gl.getUniformLocation(program, 'vis');
      ptr ??= gl.getUniformLocation(program, 'ptr');
      const scale = canvas.width / Math.max(1, canvas.clientWidth);
      const open = edge
        ? edge.getBoundingClientRect().top - canvas.getBoundingClientRect().top
        : canvas.clientHeight;
      gl.uniform1f(vis, Math.max(320, Math.min(open, canvas.clientHeight)) * scale);
      gl.uniform2f(ptr, x, -y);
    },
  });
  return () => {
    window.removeEventListener('pointermove', onPointer);
    stop();
  };
}

/**
 * Draws a fullscreen fragment shader into a canvas until the returned
 * function is called. Uniforms: `r` (canvas size in pixels), `t` (seconds).
 */
function runShader(
  canvas: HTMLCanvasElement,
  fragment: string,
  options: { fps?: number; beforeDraw?: DrawHook },
): () => void {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return () => {};
  const derivatives = gl.getExtension('OES_standard_derivatives');
  const header = derivatives ? '#extension GL_OES_standard_derivatives : enable\n#define HAS_DERIV 1\n' : '';

  const vertex = compile(gl, gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
  const shader = compile(gl, gl.FRAGMENT_SHADER, header + PRELUDE + fragment);
  const program = gl.createProgram();
  if (!vertex || !shader || !program) return () => {};
  gl.attachShader(program, vertex);
  gl.attachShader(program, shader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    return () => {};
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, 'r');
  const time = gl.getUniformLocation(program, 't');

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const started = performance.now();
  let frame = 0;
  let last = 0;
  let visible = true;
  let lost = false;

  const draw = (now: number) => {
    if (lost) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    gl.uniform1f(time, still ? 20 : 20 + (now - started) / 1000);
    options.beforeDraw?.(gl, program);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.opacity = '1';
  };
  const loop = (now: number) => {
    frame = 0;
    if (!visible) return;
    if (!options.fps || now - last >= 1000 / options.fps - 1) {
      last = now;
      draw(now);
    }
    frame = requestAnimationFrame(loop);
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    draw(performance.now());
  };
  const onLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    canvas.style.opacity = '0';
    cancelAnimationFrame(frame);
    frame = 0;
  };
  canvas.addEventListener('webglcontextlost', onLost);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  resize();
  const seen = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (!visible) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (still) {
      draw(performance.now());
    } else if (!frame) {
      frame = requestAnimationFrame(loop);
    }
  });
  seen.observe(canvas);

  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    sizes.disconnect();
    seen.disconnect();
    canvas.removeEventListener('webglcontextlost', onLost);
    if (!lost) {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(shader);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  };
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}
