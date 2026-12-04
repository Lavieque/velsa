"use client";

import { useEffect, useRef } from "react";

/**
 * The brand name at the foot of every page, drawn as a cloud of dots that
 * the cursor pushes through.
 *
 * Each dot is a particle on a spring to its place in the letterform. The
 * pointer applies a radial force inside a small radius; the springs pull
 * everything back. Nothing is scripted — the shapes the name makes as a
 * reader drags across it are the physics, so it is never the same twice.
 *
 * The whole thing settles. Once every dot is home and still, the loop stops
 * painting and only wakes on the next pointer move, which is what keeps a
 * decorative footer from holding a core awake for the life of the tab.
 *
 * It is a canvas with `role="img"` and the name as its label, so a screen
 * reader is told the brand name once and none of this reaches it.
 */

/* -------------------------------------------------------------------------- */
/* A 5 × 7 uppercase face                                                     */
/* -------------------------------------------------------------------------- */

const GLYPHS: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01111"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "10001", "11001", "10101", "10011", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
  "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

const ROWS = 7;

/* -------------------------------------------------------------------------- */
/* Tuning                                                                     */
/* -------------------------------------------------------------------------- */

/** Dots along each edge of one glyph pixel. Three means nine dots a pixel. */
const DOTS_PER_PIXEL = 3;
/** Dot diameter as a fraction of its cell. */
const DOT_SCALE = 0.72;
/** Empty pixel columns between glyphs. */
const LETTER_SPACING = 1;
/** Share of dots painted in the accent colour. */
const ACCENT_RATIO = 0.03;
/** Faint impression of the finished name, under the live dots. */
const GHOST_OPACITY = 0.07;
const STIFFNESS = 0.045;
const DAMPING = 0.86;
/** Push radius, in glyph pixels. */
const POINTER_RADIUS = 2.2;
const POINTER_FORCE = 1;
const ASSEMBLE_SECONDS = 1.8;

/** Deterministic per-dot randomness, so the layout is stable across frames. */
function rand(index: number, salt: number) {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

type Field = {
  n: number;
  /** Live position. */
  x: Float32Array;
  y: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  /** Home position, in the finished letterform. */
  hx: Float32Array;
  hy: Float32Array;
  delay: Float32Array;
  accent: Uint8Array;
  /** Size of one glyph pixel and of one dot cell, in CSS pixels. */
  pixel: number;
  dot: number;
};

function buildField(text: string, width: number, height: number): Field | null {
  const chars = [...text.toUpperCase()].filter((c) => GLYPHS[c]);
  if (!chars.length) return null;

  const widths = chars.map((c) => GLYPHS[c][0].length);
  const columns =
    widths.reduce((a, b) => a + b, 0) + LETTER_SPACING * (chars.length - 1);

  // The name is set as large as it can be and still fit both ways.
  const pixel = Math.min(width / (columns || 1), height / ROWS);
  const dot = pixel / DOTS_PER_PIXEL;

  const textW = columns * pixel;
  const textH = ROWS * pixel;
  const offsetX = (width - textW) / 2;
  // Bottom-aligned: the wordmark sits on the foot of the page.
  const offsetY = height - textH;

  const hx: number[] = [];
  const hy: number[] = [];

  let penCol = 0;
  for (let c = 0; c < chars.length; c++) {
    const rows = GLYPHS[chars[c]];
    for (let r = 0; r < ROWS; r++) {
      const row = rows[r];
      for (let col = 0; col < row.length; col++) {
        if (row[col] !== "1") continue;
        for (let dy = 0; dy < DOTS_PER_PIXEL; dy++) {
          for (let dx = 0; dx < DOTS_PER_PIXEL; dx++) {
            hx.push(offsetX + (penCol + col) * pixel + (dx + 0.5) * dot);
            hy.push(offsetY + r * pixel + (dy + 0.5) * dot);
          }
        }
      }
    }
    penCol += widths[c] + LETTER_SPACING;
  }

  const n = hx.length;
  const accent = new Uint8Array(n);
  for (let i = 0; i < n; i++) accent[i] = rand(i, 9.1) < ACCENT_RATIO ? 1 : 0;

  return {
    n,
    x: Float32Array.from(hx),
    y: Float32Array.from(hy),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    hx: Float32Array.from(hx),
    hy: Float32Array.from(hy),
    delay: new Float32Array(n),
    accent,
    pixel,
    dot,
  };
}

export function PixelWordmark({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const dotColor = styles.getPropertyValue("--color-parchment").trim() || "#f3ede2";
    const accentColor = styles.getPropertyValue("--color-amber").trim() || "#d97b3f";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let dpr = 1;
    let cssW = 1;
    let cssH = 1;
    let field: Field | null = null;
    // The faint impression is the same every frame, so it is painted once
    // into its own bitmap and blitted.
    let ghost: HTMLCanvasElement | null = null;

    function measure() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = Math.max(1, canvas!.clientWidth);
      cssH = Math.max(1, canvas!.clientHeight);
      const w = Math.round(cssW * dpr);
      const h = Math.round(cssH * dpr);
      if (canvas!.width !== w || canvas!.height !== h) {
        canvas!.width = w;
        canvas!.height = h;
      }
      field = buildField(text, cssW, cssH);
      ghost = null;
    }

    function buildGhost() {
      if (!field || GHOST_OPACITY <= 0) return null;
      const layer = document.createElement("canvas");
      layer.width = canvas!.width;
      layer.height = canvas!.height;
      const g = layer.getContext("2d");
      if (!g) return null;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = dotColor;
      g.globalAlpha = GHOST_OPACITY;
      g.beginPath();
      const r = (field.dot * DOT_SCALE) / 2;
      for (let i = 0; i < field.n; i++) {
        g.moveTo(field.hx[i] + r, field.hy[i]);
        g.arc(field.hx[i], field.hy[i], r, 0, Math.PI * 2);
      }
      g.fill();
      return layer;
    }

    /**
     * One pass. `progress` is seconds into the assembly, or Infinity once
     * the name has landed, which skips the per-dot delay entirely.
     */
    function paint(progress: number) {
      if (!field) return;
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      ghost ||= buildGhost();
      if (ghost) ctx!.drawImage(ghost, 0, 0);

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = (field.dot * DOT_SCALE) / 2;
      const settled = progress === Infinity;

      // Two passes, one per colour, each a single path. Nine thousand arcs
      // in two fills rather than nine thousand fills.
      for (let pass = 0; pass < 2; pass++) {
        ctx!.fillStyle = pass === 0 ? dotColor : accentColor;

        if (settled) {
          ctx!.globalAlpha = 1;
          ctx!.beginPath();
          for (let i = 0; i < field.n; i++) {
            if (field.accent[i] !== pass) continue;
            ctx!.moveTo(field.x[i] + r, field.y[i]);
            ctx!.arc(field.x[i], field.y[i], r, 0, Math.PI * 2);
          }
          ctx!.fill();
          continue;
        }

        // Mid-assembly a dot fades in over its first 350ms. Alpha is a
        // whole-path property, so the dots are bucketed into four bands
        // instead of being drawn one at a time.
        for (let band = 1; band <= 4; band++) {
          const lo = (band - 1) / 4;
          const hi = band / 4;
          ctx!.globalAlpha = hi;
          ctx!.beginPath();
          let any = false;
          for (let i = 0; i < field.n; i++) {
            if (field.accent[i] !== pass) continue;
            const fade = Math.min(1, Math.max(0, (progress - field.delay[i]) / 0.35));
            if (fade > lo && fade <= hi) {
              ctx!.moveTo(field.x[i] + r, field.y[i]);
              ctx!.arc(field.x[i], field.y[i], r, 0, Math.PI * 2);
              any = true;
            }
          }
          if (any) ctx!.fill();
        }
      }
      ctx!.globalAlpha = 1;
    }

    /** Scatters every dot onto a ring, to be pulled in by its spring. */
    function scatter() {
      if (!field) return;
      const span = Math.max(ASSEMBLE_SECONDS, 0.2);
      for (let i = 0; i < field.n; i++) {
        const angle = rand(i, 1.3) * Math.PI * 2;
        const distance = (0.3 + rand(i, 2.7)) * Math.max(cssW, cssH) * 0.6;
        field.x[i] = cssW / 2 + Math.cos(angle) * distance;
        field.y[i] = cssH / 2 + Math.sin(angle) * distance * 0.6;
        field.vx[i] = 0;
        field.vy[i] = 0;
        // Left to right, plus a scatter, so the name writes itself rather
        // than appearing all at once.
        field.delay[i] = (field.hx[i] / cssW) * span * 0.45 + rand(i, 5.9) * span * 0.35;
      }
    }

    measure();

    let settled = reduced.matches;
    let startedAt = -1;
    let visible = false;
    let awake = true;
    let frame = 0;
    let last = performance.now();
    const pointer = { x: 0, y: 0, active: false };

    const wake = () => {
      awake = true;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !settled && startedAt < 0) {
          scatter();
          startedAt = performance.now();
        }
        if (visible) wake();
      },
      { threshold: 0.25 },
    );
    observer.observe(canvas);

    const resize = new ResizeObserver(() => {
      measure();
      if (!settled && startedAt >= 0) scatter();
      paint(settled ? Infinity : 0);
      wake();
    });
    resize.observe(canvas);

    function onPointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      wake();
    }
    function onPointerLeave() {
      pointer.active = false;
      wake();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      // Measured in 60Hz frames, so the spring behaves the same on a
      // 144Hz display as on a slow one.
      const step = Math.min(3, (now - last) / 16.667);
      last = now;
      if (!visible || !field || !awake) return;

      const progress = startedAt < 0 ? (settled ? Infinity : -1) : (now - startedAt) / 1000;
      if (progress < 0) return;

      let px = -1e9;
      let py = -1e9;
      const pushing = pointer.active && !reduced.matches;
      if (pushing) {
        const rect = canvas!.getBoundingClientRect();
        px = pointer.x - rect.left;
        py = pointer.y - rect.top;
      }

      const radius = Math.max(1, POINTER_RADIUS * field.pixel);
      const radiusSq = radius * radius;
      const force = POINTER_FORCE * field.pixel * 0.35;
      const damping = DAMPING ** step;
      let energy = 0;

      for (let i = 0; i < field.n; i++) {
        if (progress !== Infinity && progress < field.delay[i]) {
          energy += 1;
          continue;
        }

        let ax = (field.hx[i] - field.x[i]) * STIFFNESS;
        let ay = (field.hy[i] - field.y[i]) * STIFFNESS;

        if (pushing) {
          const dx = field.x[i] - px;
          const dy = field.y[i] - py;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 1e-4) {
            const dist = Math.sqrt(distSq);
            // Falls off with the square of the distance, so the cursor has
            // a soft edge rather than a hard shell.
            const falloff = 1 - dist / radius;
            const push = falloff * falloff * force;
            ax += (dx / dist) * push;
            ay += (dy / dist) * push;
          }
        }

        field.vx[i] = (field.vx[i] + ax * step) * damping;
        field.vy[i] = (field.vy[i] + ay * step) * damping;
        field.x[i] += field.vx[i] * step;
        field.y[i] += field.vy[i] * step;

        energy +=
          Math.abs(field.vx[i]) +
          Math.abs(field.vy[i]) +
          Math.abs(field.hx[i] - field.x[i]) * 0.1 +
          Math.abs(field.hy[i] - field.y[i]) * 0.1;
      }

      if (!settled && (progress === Infinity || progress > ASSEMBLE_SECONDS + 0.4)) {
        settled = true;
      }
      paint(settled ? Infinity : progress);

      // Snap home and stop. Below this threshold the motion is under a
      // tenth of a pixel and the loop is burning a core for nothing.
      if (settled && energy < 0.02 * Math.max(1, field.n * 0.01)) {
        for (let i = 0; i < field.n; i++) {
          field.x[i] = field.hx[i];
          field.y[i] = field.hy[i];
          field.vx[i] = 0;
          field.vy[i] = 0;
        }
        paint(Infinity);
        awake = false;
      }
    }

    paint(settled ? Infinity : 0);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
    };
  }, [text]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={text}
      className={`block h-full w-full [touch-action:pan-y] ${className}`}
    />
  );
}
