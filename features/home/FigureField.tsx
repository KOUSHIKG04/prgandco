"use client";

import { useEffect, useRef } from "react";

/** Characters of a ledger: digits, the rupee sign and the working marks. */
const GLYPHS = "0123456789₹%+−=÷×✓·.,".split("");
const CELL = 16;
/** Share of cells that change on each tick, and the tick length (ms). */
const CHURN = 0.015;
const TICK = 140;

/**
 * Background of the home hero (owner's request, 19 Dec 2026, after the hero of
 * worklist.in): a field of faint ledger characters that fades out toward the
 * middle and the foot, so the text stays clear. A few characters change on
 * every tick. Still under reduced motion, paused off screen or in a hidden
 * tab. Decorative only.
 */
export function FigureField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let rows = 0;
    let cells: { g: string; a: number }[] = [];
    let timer = 0;
    let visible = true;

    const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    /** Strong at the sides, clear in the middle, fading toward the foot. */
    const weight = (c: number, r: number) => {
      const x = Math.abs((c + 0.5) / cols - 0.5) * 2;
      const side = Math.min(1, Math.max(0, (x - 0.32) / 0.5));
      const foot = 1 - Math.max(0, (r / rows - 0.55) / 0.45);
      return side * side * foot;
    };
    const alpha = (c: number, r: number) =>
      0.3 * weight(c, r) * (0.4 + Math.random() * 0.6);

    const draw = (i: number) => {
      const x = (i % cols) * CELL;
      const y = Math.floor(i / cols) * CELL;
      ctx.clearRect(x, y, CELL, CELL);
      const cell = cells[i];
      if (cell.a < 0.02) return;
      ctx.fillStyle = `rgba(160, 160, 160, ${cell.a})`;
      ctx.fillText(cell.g, x + CELL / 2, y + CELL / 2);
    };

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      cells = Array.from({ length: cols * rows }, (_, i) => ({
        g: pick(),
        a: alpha(i % cols, Math.floor(i / cols)),
      }));
      ctx.clearRect(0, 0, width, height);
      cells.forEach((_, i) => draw(i));
    };

    const tick = () => {
      if (visible && !document.hidden) {
        const n = Math.max(1, Math.floor(cells.length * CHURN));
        for (let k = 0; k < n; k++) {
          const i = Math.floor(Math.random() * cells.length);
          cells[i] = { g: pick(), a: alpha(i % cols, Math.floor(i / cols)) };
          draw(i);
        }
      }
      timer = window.setTimeout(tick, TICK);
    };

    layout();
    const resize = new ResizeObserver(layout);
    resize.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    seen.observe(canvas);
    if (!still) timer = window.setTimeout(tick, TICK);
    return () => {
      window.clearTimeout(timer);
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
