"use client";

import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from "react";

interface LiquidGlassProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Corner radius in px; clamped to a full pill. */
  radius: number;
  /** How far, in px, the rim bends what is behind it. Capped at half the
   *  short side so small glass never pulls its own centre out to the rim. */
  bend?: number;
  /** Width of the curved rim in px. */
  rim?: number;
  /** Frosting in px. Raise it when text sits on the glass. */
  blur?: number;
}

/* Displacement map: red pushes sideways, blue pushes up and down, and the
   blurred grey centre leaves the middle of the glass undistorted. */
function displacementMap(w: number, h: number, radius: number, rim: number) {
  const r = Math.min(radius, h / 2, w / 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
<defs><linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
<linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient></defs>
<rect width="${w}" height="${h}" fill="url(#x)"/>
<rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/>
<rect x="${rim}" y="${rim}" width="${Math.max(w - rim * 2, 0)}" height="${Math.max(h - rim * 2, 0)}" rx="${Math.max(r - rim, 0)}" fill="#808080" style="filter:blur(${rim / 2}px)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/* Glass whose rim refracts the page behind it. Only Chromium can run an SVG
   filter on a backdrop; other browsers keep the blurred .glass styling. */
export default function LiquidGlass({
  children,
  className = "",
  style,
  radius,
  bend = 60,
  rim = 14,
  blur = 1.5,
}: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = `liquid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("userAgentData" in navigator)) return;
    const observer = new ResizeObserver(() => {
      setSize({ w: element.offsetWidth, h: element.offsetHeight });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const refraction = size
    ? { backdropFilter: `url(#${id}) blur(${blur}px) saturate(1.5)` }
    : undefined;

  return (
    <div
      ref={ref}
      className={`glass glass-clear ${className}`}
      style={{ borderRadius: radius, ...refraction, ...style }}
    >
      {size ? (
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage
              href={displacementMap(size.w, size.h, radius, rim)}
              x="0"
              y="0"
              width={size.w}
              height={size.h}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={-Math.min(bend, Math.min(size.w, size.h) / 2)}
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>
        </svg>
      ) : null}
      {children}
    </div>
  );
}
