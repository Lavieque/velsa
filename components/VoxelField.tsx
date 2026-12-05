"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The voxel terrain behind the first screen: a lattice of real cubes, lit,
 * fogged and seen through a perspective camera that the cursor steers.
 *
 * It is WebGL rather than a canvas drawing because of the instance count.
 * The field is 64 × 64 columns — four thousand cubes, twelve triangles each —
 * and it is one draw call: the cube is uploaded once, the cell offsets once,
 * and `drawArraysInstanced` does the rest. The height of every column is
 * computed on the GPU from the cell's own coordinates, so no geometry is
 * uploaded per frame and nothing is sorted on the CPU.
 *
 * What the reader gets for that: the field has depth. Cubes occlude each
 * other, the far ones sink into fog, the near ones catch a rim light, and
 * moving the cursor moves the camera and pushes a ripple through the terrain
 * under it.
 */

/* -------------------------------------------------------------------------- */
/* Tuning                                                                     */
/* -------------------------------------------------------------------------- */

const GRID = 64;
/** Fraction of a cell left empty between cubes. */
const GAP = 0.08;
/** Height of the tallest column, in cells. */
const AMPLITUDE = 3.2;
/** How much terrain fits in a cell — smaller is a wider, slower landscape. */
const WAVE_SCALE = 0.07;
const SPEED = 0.35;
const GLOW = 0.9;
const FOG = 1.5;
/** Screen-space fades, so the type over the field stays readable. */
const FADE_TOP = 0.3;
const FADE_BOTTOM = 0.36;
const VIGNETTE = 0.55;
const CAMERA_HEIGHT = 9;
/** How far the cursor swings the camera. */
const PARALLAX = 0.6;

/* -------------------------------------------------------------------------- */
/* Shaders                                                                    */
/* -------------------------------------------------------------------------- */

const VERTEX = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;     // unit cube, top face at y = 0
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aCell;    // per-instance lattice coordinate

uniform mat4 uProj, uView;
uniform float uTime, uGap, uHeight, uScale, uSpeed;
uniform vec2 uPointer;
uniform float uPointerAmt;

out vec3 vNormal;
out vec3 vLocal;
out vec3 vWorld;
out float vLift;
out float vSpark;

// Value noise. Cheap, and the field is stepped afterwards anyway, so the
// banding a gradient noise would avoid is not visible here.
vec3 hash3(vec2 p) {
  vec3 q = vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)));
  return fract(sin(q) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash3(i).x;
  float b = hash3(i + vec2(1, 0)).x;
  float c = hash3(i + vec2(0, 1)).x;
  float d = hash3(i + vec2(1, 1)).x;
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return s;
}

void main() {
  float t = uTime * uSpeed;

  // Terrain: drifting noise, a slow swell across the whole field, and the
  // bump under the cursor.
  float h = fbm(aCell * uScale + vec2(t * 0.35, t * 0.22));
  h = h * h * 1.6;
  h += 0.35 * sin(aCell.x * 0.18 + t * 0.9) * cos(aCell.y * 0.14 - t * 0.6);

  float d = distance(aCell, uPointer);
  h += exp(-d * d * 0.012) * uPointerAmt * 1.4;

  // Quantised to six steps per unit. This is the whole character of the
  // piece: a continuous height would be a dune, not a voxel field.
  h = floor(h * 6.0 + 0.5) / 6.0;

  float side = 1.0 - uGap;
  vec3 world = vec3(aCell.x, h * uHeight, aCell.y) + aPos * vec3(side, 1.0, side);

  vNormal = aNormal;
  vLocal = aPos;
  vWorld = world;
  vLift = h;
  vSpark = hash3(aCell).y;

  gl_Position = uProj * uView * vec4(world, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;

in vec3 vNormal;
in vec3 vLocal;
in vec3 vWorld;
in float vLift;
in float vSpark;

uniform vec3 uBg, uBlock, uAccent, uCam;
uniform float uTime, uSpeed, uGlow, uFog, uFadeTop, uFadeBottom, uVignette;
uniform vec2 uRes;

out vec4 outColor;

void main() {
  vec3 n = normalize(vNormal);
  vec3 light = normalize(vec3(-0.45, 0.85, 0.35));
  float diff = max(dot(n, light), 0.0);
  float top = step(0.5, n.y);

  // A bevel, drawn by darkening the last tenth of each face. Without it the
  // field is a single mass; with it every cube keeps its own edge.
  vec2 face = abs(n.y) > 0.5 ? vLocal.xz : (abs(n.x) > 0.5 ? vLocal.zy : vLocal.xy);
  float edge = smoothstep(0.40, 0.5, max(abs(face.x), abs(face.y)));

  vec3 base = uBlock * (0.28 + 0.85 * diff) + uBlock * 0.18 * top;
  base *= 1.0 - edge * 0.55;

  // The light the page already casts: a band travelling across the field,
  // and a scattering of lit tiles on the crests.
  float band = smoothstep(0.965, 1.0,
    sin(vWorld.x * 0.08 + vWorld.z * 0.05 - uTime * uSpeed * 1.4) * 0.5 + 0.5);
  float hot = smoothstep(0.85, 1.25, vLift) * step(0.93, vSpark);
  float g = (band * 0.45 + hot * 0.9) * top * uGlow;

  vec3 col = mix(base, uAccent * (1.1 + 0.4 * diff), clamp(g, 0.0, 1.0));

  vec3 view = normalize(uCam - vWorld);
  col += uAccent * pow(1.0 - max(dot(n, view), 0.0), 3.0) * 0.08 * uGlow;

  // Distance fog, so the lattice has no far edge to give itself away.
  float f = 1.0 - exp(-pow(length(uCam - vWorld) * uFog * 0.012, 1.6));
  col = mix(col, uBg, clamp(f, 0.0, 1.0));

  // Screen-space fades. The headline sits over the lower half, so the field
  // is taken down to the page colour under it.
  vec2 uv = gl_FragCoord.xy / uRes;
  col = mix(col, uBg, (1.0 - smoothstep(0.0, uFadeBottom, uv.y)) * 0.92);
  col = mix(col, uBg, smoothstep(1.0 - uFadeTop, 1.0, uv.y) * 0.9);
  col = mix(col, uBg, smoothstep(0.35, 1.05, length((uv - 0.5) * vec2(1.25, 1.0))) * uVignette);

  outColor = vec4(col, 1.0);
}`;

/* -------------------------------------------------------------------------- */
/* Maths                                                                      */
/* -------------------------------------------------------------------------- */

function perspective(fovY: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovY / 2);
  const d = 1 / (near - far);
  // prettier-ignore
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * d, -1,
    0, 0, 2 * far * near * d, 0,
  ]);
}

function lookAt(eye: number[], target: number[], up: number[]) {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz);
  zx /= len;
  zy /= len;
  zz /= len;

  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz);
  xx /= len;
  xy /= len;
  xz /= len;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  // prettier-ignore
  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1,
  ]);
}

/**
 * One cube: six faces, two triangles each, with the face normal on every
 * vertex so the shading stays flat. Shifted down half a unit so the top face
 * sits exactly at the column's height.
 */
function cubeGeometry() {
  const faces: [number[], number[][]][] = [
    [[0, 1, 0], [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]]],
    [[0, -1, 0], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]],
    [[1, 0, 0], [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]]],
    [[-1, 0, 0], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]],
    [[0, 0, 1], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]],
    [[0, 0, -1], [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]]],
  ];

  const data: number[] = [];
  for (const [normal, corners] of faces) {
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const c = corners[i];
      data.push(c[0] * 0.5, c[1] * 0.5 - 0.5, c[2] * 0.5, normal[0], normal[1], normal[2]);
    }
  }
  return new Float32Array(data);
}

/** Resolves a CSS colour to linear 0–1 components. */
function toRgb(value: string, fallback: [number, number, number]): [number, number, number] {
  const probe = document.createElement("canvas").getContext("2d");
  if (!probe) return fallback;
  probe.fillStyle = "#000";
  probe.fillStyle = value;
  const resolved = probe.fillStyle as string;

  if (resolved.startsWith("#")) {
    const n = parseInt(resolved.slice(1), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const parts = resolved.match(/[\d.]+/g);
  if (!parts) return fallback;
  return [+parts[0] / 255, +parts[1] / 255, +parts[2] / 255];
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export function VoxelField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Set when WebGL2 is missing or the context is lost. The fallback below is
  // not a blank box: it is the same idea in CSS, so the hero still has a
  // floor under the headline.
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    if (!gl) {
      setFailed(true);
      return;
    }

    const onLost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    /* --- program ---------------------------------------------------------- */

    function compile(type: number, source: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.warn(gl!.getShaderInfoLog(shader));
      }
      return shader;
    }

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      proj: u("uProj"),
      view: u("uView"),
      time: u("uTime"),
      gap: u("uGap"),
      height: u("uHeight"),
      scale: u("uScale"),
      speed: u("uSpeed"),
      pointer: u("uPointer"),
      pointerAmt: u("uPointerAmt"),
      bg: u("uBg"),
      block: u("uBlock"),
      accent: u("uAccent"),
      cam: u("uCam"),
      glow: u("uGlow"),
      fog: u("uFog"),
      res: u("uRes"),
      fadeTop: u("uFadeTop"),
      fadeBottom: u("uFadeBottom"),
      vignette: u("uVignette"),
    };

    /* --- geometry --------------------------------------------------------- */

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const cube = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cube);
    gl.bufferData(gl.ARRAY_BUFFER, cubeGeometry(), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);

    // One offset per column, uploaded once. The divisor is what turns the
    // cube into GRID² cubes without GRID² draw calls.
    const cells = new Float32Array(GRID * GRID * 2);
    let at = 0;
    for (let row = 0; row < GRID; row++) {
      for (let col = 0; col < GRID; col++) {
        cells[at++] = col - GRID / 2;
        cells[at++] = row - GRID / 2;
      }
    }
    const cellBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cellBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, cells, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 8, 0);
    gl.vertexAttribDivisor(2, 1);

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);

    /* --- palette ---------------------------------------------------------- */

    const styles = getComputedStyle(document.documentElement);
    const token = (name: string, fallback: [number, number, number]) =>
      toRgb(styles.getPropertyValue(name).trim(), fallback);

    const bg = token("--color-ink", [0.078, 0.063, 0.039]);
    const accent = token("--color-amber", [0.851, 0.482, 0.247]);
    // The cube material: the page's own ink, warmed and lifted far enough to
    // read as a surface rather than as a hole in the background.
    const block: [number, number, number] = [
      bg[0] + 0.1,
      bg[1] + 0.077,
      bg[2] + 0.055,
    ];

    /* --- pointer ---------------------------------------------------------- */

    // Target and eased value. The camera follows the cursor at 6% a frame,
    // which is slow enough that a flick across the hero reads as a glide.
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, amt: 0, tamt: 0 };

    function onPointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      if (event.clientY < rect.top || event.clientY > rect.bottom) {
        pointer.tamt = 0;
        return;
      }
      pointer.tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.tamt = 1;
    }

    function onPointerLeave() {
      pointer.tamt = 0;
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    /* --- loop ------------------------------------------------------------- */

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);

    const started = performance.now();
    let frame = 0;
    // Redrawn once more after a resize or a motion-preference change even
    // when the animation is off, so the still frame is never stale.
    let dirty = true;

    function render() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas!.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas!.clientHeight * dpr));
      if (canvas!.width !== width || canvas!.height !== height) {
        canvas!.width = width;
        canvas!.height = height;
      }

      // Frozen at a flattering moment when motion is unwelcome, rather than
      // at t = 0 where the noise has not yet opened out.
      const time = reduced.matches ? 8 : (performance.now() - started) / 1000;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.amt += ((reduced.matches ? 0 : pointer.tamt) - pointer.amt) * 0.04;

      gl!.viewport(0, 0, width, height);
      gl!.clearColor(bg[0], bg[1], bg[2], 1);
      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);

      const swing = PARALLAX;
      const distance = GRID * 0.42;
      const eye = [pointer.x * swing * 4, CAMERA_HEIGHT - pointer.y * swing * 2, distance];
      const target = [0, 0, -GRID * 0.12];

      gl!.uniformMatrix4fv(uniforms.proj, false, perspective((40 * Math.PI) / 180, width / height, 0.1, 400));
      gl!.uniformMatrix4fv(uniforms.view, false, lookAt(eye, target, [0, 1, 0]));
      gl!.uniform3fv(uniforms.cam, eye);
      gl!.uniform1f(uniforms.time, time);
      gl!.uniform1f(uniforms.gap, GAP);
      gl!.uniform1f(uniforms.height, AMPLITUDE);
      gl!.uniform1f(uniforms.scale, WAVE_SCALE);
      gl!.uniform1f(uniforms.speed, SPEED);
      gl!.uniform1f(uniforms.glow, GLOW);
      gl!.uniform1f(uniforms.fog, FOG);
      gl!.uniform2f(uniforms.res, width, height);
      gl!.uniform1f(uniforms.fadeTop, FADE_TOP);
      gl!.uniform1f(uniforms.fadeBottom, FADE_BOTTOM);
      gl!.uniform1f(uniforms.vignette, VIGNETTE);
      gl!.uniform2f(uniforms.pointer, pointer.x * GRID * 0.35, GRID * 0.05 + pointer.y * GRID * 0.2);
      gl!.uniform1f(uniforms.pointerAmt, pointer.amt);
      gl!.uniform3fv(uniforms.bg, bg);
      gl!.uniform3fv(uniforms.block, block);
      gl!.uniform3fv(uniforms.accent, accent);

      gl!.bindVertexArray(vao);
      gl!.drawArraysInstanced(gl!.TRIANGLES, 0, 36, GRID * GRID);
    }

    function loop() {
      frame = requestAnimationFrame(loop);
      if (!visible) return;
      // With motion off the loop still turns, but it only paints when
      // something has actually changed.
      if (reduced.matches && !dirty) return;
      dirty = false;
      render();
    }

    function invalidate() {
      dirty = true;
    }

    window.addEventListener("resize", invalidate, { passive: true });
    reduced.addEventListener("change", invalidate);

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", invalidate);
      document.removeEventListener("pointerleave", onPointerLeave);
      reduced.removeEventListener("change", invalidate);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  if (failed) {
    // The same floor, in two gradients: a grid laid flat by a rotateX and a
    // warm pool of light on it. Not the terrain, but not an empty hero.
    return (
      <div aria-hidden className={`relative overflow-hidden ${className}`}>
        <div
          className="absolute -left-[60%] -right-[60%] top-[38%] h-[120%] origin-[50%_0] [transform:perspective(760px)_rotateX(62deg)]"
          style={{
            background:
              "repeating-linear-gradient(90deg, var(--color-ink) 0 3px, transparent 3px 84px)," +
              "repeating-linear-gradient(0deg, var(--color-ink) 0 3px, transparent 3px 84px)," +
              "var(--color-ink-soft)",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(46%_22%_at_62%_62%,rgba(217,123,63,0.34),transparent_72%),linear-gradient(180deg,var(--color-ink)_36%,transparent_58%)]" />
      </div>
    );
  }

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
