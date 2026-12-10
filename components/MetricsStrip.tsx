"use client";

import React, { useEffect, useRef, useState } from "react";
import { HERO_METRICS } from "@/data/portfolio";

const WaveDividerSvg = (
  <div aria-hidden="true" className="flex items-center justify-center">
    <svg viewBox="0 0 800 24" fill="none" className="w-full max-w-3xl h-6">
      <path
        d="M4 12C64 2 118 22 180 12C242 2 296 22 358 12C420 2 474 22 536 12C598 2 652 22 714 12C752 6 778 14 796 12"
        stroke="#5C1A24"
        strokeWidth={1.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="pencil-path"
        style={{ "--dash-len": 860 } as React.CSSProperties}
      />
    </svg>
  </div>
);

const MetricCircleSvg = (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 60"
    fill="none"
    className="absolute -inset-2 w-full h-full pointer-events-none"
  >
    <path
      d="M10 34C6 16 32 6 62 6C96 6 114 18 112 32C110 48 82 54 54 54C26 54 8 46 14 28"
      stroke="#D9913B"
      strokeWidth={1.75}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      className="pencil-path-delayed"
      style={{ "--dash-len": 320 } as React.CSSProperties}
    />
  </svg>
);

interface MetricCellProps {
  target: number;
  decimals: number;
  suffix: string;
  initialDisplay: string;
  label: string;
  circled: boolean;
  hasDivider: boolean;
}

const MetricCell = React.memo(function MetricCell({
  target,
  decimals,
  suffix,
  initialDisplay,
  label,
  circled,
  hasDivider,
}: MetricCellProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [text, setText] = useState(initialDisplay);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            const duration = 850;
            const start = performance.now();
            const step = (now: number) => {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              setText((target * eased).toFixed(decimals) + suffix);
              if (t < 1) {
                rafId = requestAnimationFrame(step);
              } else {
                setText(target.toFixed(decimals) + suffix);
              }
            };
            rafId = requestAnimationFrame(step);
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, decimals, suffix]);

  return (
    <div
      ref={ref}
      className={`${
        hasDivider ? "hairline-divider-v pl-gutter-lg" : "relative pr-gutter-md"
      } flex flex-col gap-gutter-xs`}
    >
      {circled ? (
        <div className="relative inline-block self-start">
          <span className="font-display text-display-lg-mobile md:text-display-lg text-light-primary tabular-nums relative z-10">
            {text}
          </span>
          {MetricCircleSvg}
        </div>
      ) : (
        <span className="font-display text-display-lg-mobile md:text-display-lg text-light-primary tabular-nums">
          {text}
        </span>
      )}
      <span className="font-body text-body-md text-light-on-surface-variant">
        {label}
      </span>
    </div>
  );
});

const MetricsStrip = React.memo(function MetricsStrip() {
  return (
    <>
      {WaveDividerSvg}
      <section
        aria-label="Impact metrics"
        className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg py-gutter-md"
      >
        {HERO_METRICS.map((metric, idx) => (
          <MetricCell
            key={metric.id}
            target={metric.target}
            decimals={metric.decimals}
            suffix={metric.suffix}
            initialDisplay={metric.display}
            label={metric.label}
            circled={metric.circled}
            hasDivider={idx > 0}
          />
        ))}
      </section>
    </>
  );
});

export default MetricsStrip;
