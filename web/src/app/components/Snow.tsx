import { useEffect, useRef } from "react";
import type { Theme } from "./types";

type SnowProps = {
  theme: Theme;
};

export function Snow({ theme }: SnowProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const flakesRef = useRef<
    Array<{ x: number; y: number; r: number; vx: number; vy: number }>
  >([]);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;
    const canvas: HTMLCanvasElement = canvasEl;
    const context: CanvasRenderingContext2D = ctx;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((window.innerWidth * window.innerHeight) / 18000);
      const flakes: Array<{ x: number; y: number; r: number; vx: number; vy: number }> = [];
      for (let i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: Math.random() * 2 + 0.8,
          vx: (Math.random() - 0.5) * 0.3,
          vy: Math.random() * 0.6 + 0.3,
        });
      }
      flakesRef.current = flakes;
    }

    function step() {
      const flakes = flakesRef.current;
      context.clearRect(0, 0, canvas.width, canvas.height);
      const color = theme === "dark" ? "rgba(255,255,255,0.85)" : "rgba(120,120,120,0.7)";
      context.fillStyle = color;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.x += f.vx + Math.sin(f.y * 0.01) * 0.05;
        f.y += f.vy;
        if (f.y > window.innerHeight + 5) {
          f.y = -5;
          f.x = Math.random() * window.innerWidth;
        }
        if (f.x < -5) f.x = window.innerWidth + 5;
        if (f.x > window.innerWidth + 5) f.x = -5;
        context.beginPath();
        context.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        context.fill();
      }
      rafRef.current = requestAnimationFrame(step);
    }

    resize();
    step();
    window.addEventListener("resize", resize);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
