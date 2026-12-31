import { isPlatformServer } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID } from '@angular/core';
import { Hill, MAX_HILLS, TERRAIN_GLSL } from './map-terrain';

/**
 * The hero's trail map, drawn with WebGL in the StartDesk page's blues:
 * contour lines with a heavier index line every fifth, hillshade, and water to
 * the west with faint soundings. Lines near the pointer light up like a
 * headlamp.
 *
 * The map is still, so it draws only when something changes (size, pointer, hills),
 * renders at most 1.5x device pixels, and stays hidden (the panel's flat color
 * shows) if WebGL is unavailable.
 */
@Directive({
  selector: 'canvas[jdMapGl]',
  standalone: true,
  host: { class: 'gl', 'aria-hidden': 'true' },
})
export class JdMapGlDirective implements AfterViewInit, OnDestroy {
  /** CSS pixels per world unit. */
  @Input() jdMapUnit = 560;
  /** The hills under the pins. */
  @Input() set jdMapHills(hills: Hill[]) {
    this.hills = hills;
    this.map?.redraw();
  }

  private map?: MapRenderer;
  private hills: Hill[] = [];

  constructor(
    private el: ElementRef<HTMLCanvasElement>,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platform: object,
  ) {}

  ngAfterViewInit(): void {
    // The build renders the page's HTML without a canvas to draw on.
    if (isPlatformServer(this.platform)) return;
    this.zone.runOutsideAngular(() => {
      this.map = startMap(
        this.el.nativeElement,
        () => this.jdMapUnit,
        () => this.hills,
      );
    });
  }

  ngOnDestroy(): void {
    this.map?.stop();
  }

  /** Points the headlamp at a spot in the canvas, in CSS pixels; null turns it off. */
  pointer(x: number | null, y = 0): void {
    this.map?.pointer(x, y);
  }
}

const SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;
uniform float u;
uniform vec2 ptr;
uniform float lamp;
const vec3 BG = vec3(.047, .047, .055);
const vec3 BLUE = vec3(.267, .388, 1.);
const vec3 PALE = vec3(.8, .83, .96);
const vec3 WATER = vec3(.036, .04, .066);
const vec3 SHORE = vec3(.56, .63, .98);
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
float lines(float L, float w) {
#ifdef HAS_DERIV
  float fw = max(fwidth(L), 1e-4);
#else
  float fw = .06;
#endif
  float d = abs(fract(L - .5) - .5) / fw;
  return 1. - smoothstep(w - .75, w + .75, d);
}
${TERRAIN_GLSL}
void main() {
  vec2 f = gl_FragCoord.xy;
  vec2 p = (f - .5 * r) / u;
  float e = terrain(p) - SEA;
  float L = e * LINES;
#ifdef HAS_DERIV
  float fe = max(fwidth(e), 1e-5);
#else
  float fe = 1. / u;
#endif
  float land = smoothstep(-fe, fe, e);
  float depth = clamp(-e * 2.6, 0., 1.);

  // The headlamp: a soft pool of light around the pointer.
  float d = length(f - ptr) / (u * .32);
  float glow = lamp * exp(-d * d);

  vec3 col = BG;
  // Water: deepens offshore, with faint soundings near the shore.
  col = mix(col, WATER * (1. - .45 * depth), 1. - land);
  col += SHORE * lines(L, .45) * (1. - land) * (1. - depth) * (.08 + .14 * glow);

  // Land: a dark navy ground, lit from the northwest.
  vec3 ground = vec3(.052, .056, .082);
#ifdef HAS_DERIV
  vec2 g = vec2(dFdx(e), dFdy(e)) * u;
  float shade = dot(normalize(vec3(-g * .7, 1.)), normalize(vec3(-.6, .55, .58)));
  ground *= .78 + .42 * shade;
#endif
  col = mix(col, ground, land);

  // Contours, with an index contour every fifth line.
  float ln = lines(L, .5);
  float lx = lines(L / 5., .75);
  col += BLUE * ln * land * (.3 + .6 * glow);
  col = mix(col, PALE, lx * land * (.3 + .46 * glow));
  // The shoreline.
  col = mix(col, SHORE, (1. - smoothstep(0., 1.3, abs(e) / fe)) * (.42 + .4 * glow));

  col += (hash(f) - .5) * .02;
  gl_FragColor = vec4(col, 1.);
}`;

type MapRenderer = { pointer(x: number | null, y: number): void; redraw(): void; stop(): void };

function startMap(canvas: HTMLCanvasElement, unit: () => number, hills: () => Hill[]): MapRenderer {
  const none: MapRenderer = { pointer: () => {}, redraw: () => {}, stop: () => {} };
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return none;
  const derivatives = gl.getExtension('OES_standard_derivatives');
  const header = derivatives ? '#extension GL_OES_standard_derivatives : enable\n#define HAS_DERIV 1\n' : '';
  const vertex = compile(gl, gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
  const shader = compile(gl, gl.FRAGMENT_SHADER, header + SHADER);
  const program = gl.createProgram();
  if (!vertex || !shader || !program) return none;
  gl.attachShader(program, vertex);
  gl.attachShader(program, shader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    return none;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const resolution = uniform('r');
  const scale = uniform('u');
  const pointerAt = uniform('ptr');
  const lampAt = uniform('lamp');
  const hillsAt = uniform('hills');
  const hillData = new Float32Array(4 * MAX_HILLS);

  let ratio = 1;
  let px = -1e4;
  let py = -1e4;
  let lamp = 0;
  let lampTarget = 0;
  let frame = 0;
  let lost = false;

  const draw = () => {
    frame = 0;
    if (lost) return;
    lamp += (lampTarget - lamp) * 0.18;
    if (Math.abs(lampTarget - lamp) < 0.01) lamp = lampTarget;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    gl.uniform1f(scale, unit() * ratio);
    gl.uniform2f(pointerAt, px * ratio, canvas.height - py * ratio);
    gl.uniform1f(lampAt, lamp);
    hillData.fill(0);
    hills()
      .slice(0, MAX_HILLS)
      .forEach((hill, i) => hillData.set([hill.x, hill.y, hill.top, hill.size], 4 * i));
    gl.uniform4fv(hillsAt, hillData);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.opacity = '1';
    if (lamp !== lampTarget) request();
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const resize = () => {
    ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    draw();
  };
  const onLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    canvas.style.opacity = '0';
  };
  canvas.addEventListener('webglcontextlost', onLost);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  resize();

  return {
    pointer(x, y) {
      if (x === null) {
        lampTarget = 0;
      } else {
        px = x;
        py = y;
        lampTarget = 1;
      }
      request();
    },
    redraw: request,
    stop() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      if (!lost) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(shader);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    },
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
