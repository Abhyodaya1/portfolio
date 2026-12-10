"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import LazyTenorEmbed from "@/components/LazyTenorEmbed";

const FAN_ITEMS = [
  {
    index: "01",
    name: "Shortify",
    href: "https://github.com/Abhyodaya1/Shortify",
    bgClass: "bg-light-surface-container-low",
    angle: -3,
  },
  {
    index: "02",
    name: "MeetMind",
    href: "https://github.com/Abhyodaya1/MeetMind",
    bgClass: "bg-light-surface-container",
    angle: -1,
  },
  {
    index: "03",
    name: "ORbit",
    href: "https://github.com/Abhyodaya1/ORbit",
    bgClass: "bg-light-surface-container-low",
    angle: 1,
  },
  {
    index: "04",
    name: "ISL Translator",
    href: "https://github.com/Abhyodaya1/ISLTranslator.app",
    bgClass: "bg-light-surface-container",
    angle: 3,
  },
] as const;

const HankoSealSvg = (
  <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="w-12 h-12 shrink-0">
    <rect
      x="4"
      y="4"
      width="40"
      height="40"
      rx="8"
      stroke="#D9913B"
      strokeWidth={2}
      vectorEffect="non-scaling-stroke"
      className="pencil-path"
      style={{ "--dash-len": 180 } as React.CSSProperties}
    />
    <path
      d="M16 18H32M24 14V34M17 28C21 25 27 25 31 28"
      stroke="#D9913B"
      strokeWidth={2}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      className="pencil-path-delayed"
      style={{ "--dash-len": 100 } as React.CSSProperties}
    />
  </svg>
);

const FooterFinale = React.memo(function FooterFinale() {
  const [oddJobsVisible, setOddJobsVisible] = useState(true);
  const fanContainerRef = useRef<HTMLDivElement | null>(null);
  const fanItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const handleToggleOddJobs = useCallback(() => {
    setOddJobsVisible((prev) => !prev);
  }, []);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const onScroll = () => {
      if (window.innerWidth < 768) return;
      const container = fanContainerRef.current;
      if (!container) return;
      const vh = window.innerHeight;
      const rect = container.getBoundingClientRect();
      const spread = Math.min(1, Math.max(0, 1 - rect.top / vh));
      fanItemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rot = (FAN_ITEMS[idx]?.angle ?? 0) * spread;
        el.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="flex flex-col gap-gutter-xl py-gutter-lg pb-24">
        {/* Fan-Out Artifact Previews */}
        <div
          ref={fanContainerRef}
          className="flex flex-wrap md:flex-nowrap items-center justify-center gap-gutter-md py-gutter-sm"
        >
          {FAN_ITEMS.map((item, idx) => (
            <a
              key={item.index}
              ref={(el) => {
                fanItemRefs.current[idx] = el;
              }}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${item.bgClass} rounded-2xl px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs transition-transform duration-surface-enter`}
            >
              <span className="font-label text-label-sm text-accent-deep">
                {item.index}
              </span>
              <span className="font-title text-title-md text-light-primary">
                {item.name}
              </span>
            </a>
          ))}
        </div>

        {/* Maroon Closing CTA with Hand-Drawn Japanese Hanko Seal */}
        <div className="bg-light-primary text-light-on-primary rounded-2xl p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-lg">
            {HankoSealSvg}

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-accent uppercase">
                第四訓 — CONTACT // AVAILABLE FOR FULL-TIME ROLES
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary">
                Let’s build something enduring.
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <a
              href={`mailto:${IDENTITY.email}`}
              className="inline-flex items-center gap-gutter-xs bg-accent text-on-accent rounded-full px-gutter-lg py-gutter-sm hover:bg-light-surface transition-colors duration-state-change"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span className="font-body text-label-lg">{IDENTITY.email}</span>
            </a>
            <a
              href={IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs bg-light-primary-container text-light-on-primary rounded-full px-gutter-md py-gutter-sm hover:bg-light-surface hover:text-light-primary transition-colors duration-state-change"
            >
              <span className="font-body text-label-lg">LinkedIn</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Rare Ambient Margin Cameo (Tenor 8826892, desktop only >= 768px) */}
      <div className="hidden md:flex flex-col items-end gap-gutter-xs fixed bottom-20 right-6 z-20 transition-all duration-500">
        {oddJobsVisible && (
          <div
            className="w-32 h-24 rounded-2xl overflow-hidden opacity-45 hover:opacity-95 transition-all duration-300 shadow-sm bg-light-surface-container-low/60"
            style={{
              WebkitMaskImage:
                "radial-gradient(circle, black 64%, transparent 100%)",
              maskImage: "radial-gradient(circle, black 64%, transparent 100%)",
            }}
          >
            <LazyTenorEmbed
              embedId="8826892"
              title="Odd Jobs ambient cameo"
              className="w-full h-full border-0 outline-none pointer-events-none scale-[1.24] grayscale-[45%] hover:grayscale-0 contrast-[1.04] sepia-[10%] mix-blend-multiply transition-all duration-300"
            />
          </div>
        )}
        <button
          type="button"
          onClick={handleToggleOddJobs}
          className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container/90 text-light-on-surface-variant hover:text-light-primary font-label text-label-sm cursor-pointer transition-colors duration-state-change shadow-sm"
        >
          {oddJobsVisible ? "Odd Jobs Break" : "Show Odd Jobs"}
        </button>
      </div>
    </>
  );
});

export default FooterFinale;
