"use client";

import { useEffect, useRef, useState } from "react";
import LiquidGlass from "./LiquidGlass";

/* The cricket tracker from the projects section, as a scene: two parabolas
   joined at the bounce, and a glass lens that stays on the ball. */

const W = 600;
const H = 500;
const BOUNCE = 0.64;

function ballAt(t: number) {
  if (t <= BOUNCE) {
    const u = t / BOUNCE;
    return { x: 70 + 330 * u, y: 100 + 50 * u + 270 * u * u };
  }
  const u = (t - BOUNCE) / (1 - BOUNCE);
  return { x: 400 + 130 * u, y: 420 - 230 * u + 80 * u * u };
}

const round = (n: number) => Math.round(n * 10) / 10;

const samples = Array.from({ length: 29 }, (_, i) => {
  const { x, y } = ballAt(i / 28);
  return { x: round(x), y: round(y), t: i / 28 };
});

function phase(t: number) {
  if (t < 0.05) return "Arm release";
  if (Math.abs(t - BOUNCE) < 0.035) return "Bounce point";
  return t < BOUNCE ? "In flight" : "After the bounce";
}

export default function BallTracker() {
  const [t, setT] = useState(0.36);
  const frame = useRef(0);

  // One pass on load, then the ball belongs to the visitor.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const progress = Math.min((now - start) / 2800, 1);
      setT(progress * BOUNCE);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const ball = ballAt(t);
  const label = phase(t);

  return (
    <div>
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          role="img"
          aria-label="A cricket ball's path from release, through the bounce, to the stumps"
        >
          <path d="M20 440 H590 L560 470 H-10 Z" fill="#9fd0ff" opacity="0.28" />
          <g fill="#f5f9ff">
            <rect x="535" y="318" width="7" height="130" rx="3.5" />
            <rect x="551" y="318" width="7" height="130" rx="3.5" />
            <rect x="567" y="318" width="7" height="130" rx="3.5" />
          </g>
          {samples.map((s) => (
            <circle
              key={s.t}
              cx={s.x}
              cy={s.y}
              r={s.t <= t ? 7 : 4}
              fill="#f5f9ff"
              opacity={s.t <= t ? 0.95 : 0.5}
            />
          ))}
          <g transform={`translate(${round(ball.x)} ${round(ball.y)}) rotate(${Math.round(t * 540)})`}>
            <circle r="21" fill="var(--ball)" />
            <path d="M-19 -8 Q0 3 19 -8 M-19 8 Q0 19 19 8" transform="translate(0 -4)" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="4 3" />
          </g>
        </svg>
        <div
          className="pointer-events-none absolute"
          style={{
            left: `${round((ball.x / W) * 100)}%`,
            top: `${round((ball.y / H) * 100)}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <LiquidGlass radius={80} bend={90} rim={24} blur={1} className="size-28 sm:size-40" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-5">
        <input
          type="range"
          className="scrub"
          min={0}
          max={1000}
          value={Math.round(t * 1000)}
          onChange={(event) => {
            cancelAnimationFrame(frame.current);
            setT(Number(event.target.value) / 1000);
          }}
          aria-label="Move the ball along its path"
          aria-valuetext={label}
        />
        <p className="w-36 shrink-0 text-small font-semibold">{label}</p>
      </div>
    </div>
  );
}
