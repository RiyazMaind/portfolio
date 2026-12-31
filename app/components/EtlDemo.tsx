"use client";

import { useEffect, useRef, useState } from "react";

type State = "idle" | "running" | "done";

function Bar({ label, seconds, state, color }: { label: string; seconds: number; state: State; color: string }) {
  return (
    <div>
      <p className="text-small">{label}</p>
      <div className="mt-1.5 h-4 overflow-hidden rounded-full bg-sky/25">
        <div
          className="h-full origin-left rounded-full"
          style={{
            background: color,
            transform: `scaleX(${state === "idle" ? 0 : 1})`,
            transition: state === "running" ? `transform ${seconds}s linear` : "none",
          }}
        />
      </div>
    </div>
  );
}

/* A 500% performance boost is six times the speed, so: 6s against 1s. */
export default function EtlDemo() {
  const [state, setState] = useState<State>("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(window.clearTimeout);
  }, []);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("done");
      return;
    }
    // Paint the empty bars first so the transition has a starting point.
    setState("idle");
    timers.current.push(
      window.setTimeout(() => setState("running"), 60),
      window.setTimeout(() => setState("done"), 6100),
    );
  };

  return (
    <div className="mt-6 max-w-[34rem]">
      <div className="space-y-4">
        <Bar label="Before" seconds={6} state={state} color="var(--muted)" />
        <Bar label="After, about six times faster" seconds={1} state={state} color="var(--ink)" />
      </div>
      <button type="button" onClick={run} disabled={state === "running"} className="btn glass mt-5 text-small">
        {state === "running" ? "Running…" : state === "done" ? "Run again" : "Compare the two pipelines"}
      </button>
    </div>
  );
}
