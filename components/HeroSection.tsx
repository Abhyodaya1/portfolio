"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { HERO_ORBIT_ITEMS, IDENTITY } from "@/data/portfolio";
import LazyTenorEmbed from "@/components/LazyTenorEmbed";

const SumiBrushStrokeSvg = (
  <svg aria-hidden="true" viewBox="0 0 520 18" fill="none" className="w-full max-w-md h-4">
    <path
      d="M4 11 C120 4 260 15 390 8 C448 5 488 9 516 7"
      stroke="#18181B"
      strokeWidth={2.2}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      className="hero-beat-1-stroke"
    />
  </svg>
);

const CompassCrosshairSvg = (
  <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className="w-28 h-28 opacity-75">
    <circle cx="60" cy="60" r="46" stroke="#18181B" strokeWidth={1} strokeDasharray="3 5" />
    <circle cx="60" cy="60" r="24" stroke="#E5483B" strokeWidth={1.2} />
    <path
      d="M60 8 V28 M60 92 V112 M8 60 H28 M92 60 H112"
      stroke="#18181B"
      strokeWidth={1.2}
      strokeLinecap="round"
    />
    <text
      x="60"
      y="65"
      textAnchor="middle"
      fill="#18181B"
      fontSize="14"
      fontFamily="var(--font-space-mono), monospace"
    >
      創
    </text>
  </svg>
);

const EdoSkylineSvg = (
  <div
    aria-hidden="true"
    className="hero-skyline-beat pointer-events-none relative w-full h-16 mt-gutter-md overflow-hidden opacity-25"
  >
    <div className="spaceship-drift absolute top-1 left-0 w-full">
      <svg viewBox="0 0 48 16" fill="none" className="w-10 h-4 text-light-primary">
        <path d="M6 10 C12 4 30 4 40 9 L46 10 L36 12 L10 12 Z" fill="currentColor" />
        <ellipse cx="22" cy="7" rx="6" ry="2.2" fill="#E5483B" />
      </svg>
    </div>
    <svg
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      fill="none"
      className="w-full h-12 absolute bottom-0 left-0 text-light-primary"
    >
      <path
        d="M0 48 L0 32 L45 32 L60 22 L85 22 L100 32 L160 32 L175 18 L215 18 L230 32 L290 32 L310 14 L345 14 L365 32 L440 32 L455 24 L495 24 L510 32 L610 32 L628 12 L646 20 L664 12 L682 32 L760 32 L780 20 L820 20 L840 32 L920 32 L940 16 L985 16 L1005 32 L1080 32 L1100 22 L1145 22 L1165 32 L1200 32 L1200 48 Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
    </svg>
  </div>
);

const ORBIT_POSITION_CLASSES = [
  "-top-3 left-1/2 -translate-x-1/2",
  "top-1/2 -right-5 -translate-y-1/2",
  "-bottom-3 left-1/2 -translate-x-1/2",
  "top-1/2 -left-6 -translate-y-1/2",
] as const;

const HeroSection = React.memo(function HeroSection() {
  const [introSkipped, setIntroSkipped] = useState(false);
  const [donVisible, setDonVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeOrbitIdx, setActiveOrbitIdx] = useState(0);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSkipIntro = useCallback(() => {
    setIntroSkipped(true);
  }, []);

  const handleShowDon = useCallback(() => {
    setDonVisible(true);
  }, []);

  const handleHideDon = useCallback(() => {
    setDonVisible(false);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(IDENTITY.email).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1800);
  }, []);

  const handleOrbitSelect = useCallback((idx: number) => {
    setActiveOrbitIdx(idx);
  }, []);

  const activeOrbit = HERO_ORBIT_ITEMS[activeOrbitIdx];

  return (
    <section
      id="hero-section"
      className={`relative pt-gutter-lg pb-12 overflow-hidden ${
        introSkipped ? "intro-skipped" : ""
      }`}
    >
      {/* Subtle Skip Intro Micro-Pill */}
      <button
        type="button"
        onClick={handleSkipIntro}
        className={`absolute top-2 right-0 z-20 px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-label text-label-sm cursor-pointer transition-opacity duration-state-change ${
          introSkipped ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        Skip intro
      </button>

      {/* Vertical Japanese Margin Tagline */}
      <div
        aria-hidden="true"
        className="hero-beat-2 hidden lg:flex flex-col items-center gap-gutter-xs absolute right-0 top-14 z-10 select-none pointer-events-none"
      >
        <span
          style={{ writingMode: "vertical-rl" }}
          className="font-label text-label-sm text-light-primary/70"
        >
          {IDENTITY.kanjiMotto}
        </span>
        <span className="w-px h-10 bg-vermilion/45" />
        <span className="font-label text-label-sm text-light-secondary">
          {IDENTITY.mottoTranslation}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center relative z-10">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          {/* Beat 1: Sumi Ink Brushstroke + Name + Vermilion Hanko Seal */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-label text-label-sm text-light-secondary uppercase">
                CHAPTER 01 // EDO-TECH PORTFOLIO
              </span>
              <span className="font-label text-label-sm text-vermilion tabular-nums">
                AIR 33 · AFCAT 1 2026
              </span>
            </div>

            {SumiBrushStrokeSvg}

            <div className="flex flex-wrap items-center gap-gutter-md">
              {/* Interactive Profile Avatar (Tenor 23945774) + Overlapping Vermilion Hanko Seal */}
              <div className="hero-hanko-seal group relative w-20 h-20 shrink-0 select-none">
                <div className="w-full h-full rounded-full overflow-hidden bg-light-surface-container-low shadow-md transition-transform duration-300 group-hover:scale-105">
                  <LazyTenorEmbed
                    embedId="23945774"
                    title="Gintama profile avatar"
                    eager
                    className="w-full h-full border-0 outline-none pointer-events-none scale-[1.26] grayscale-[25%] contrast-[1.04] sepia-[10%] mix-blend-multiply transition-all duration-300 group-hover:grayscale-0"
                  />
                </div>
                <div
                  aria-label="Personal Hanko Seal AP"
                  className="absolute -bottom-1 -right-1 inline-flex flex-col items-center justify-center min-w-[2.25rem] px-1 py-0.5 rounded-md bg-vermilion text-light-on-primary font-label leading-none shadow-sm"
                >
                  <span className="text-label-sm font-bold tracking-wider">AP</span>
                  <span className="text-label-sm">印</span>
                </div>
              </div>

              <h1 className="kinetic-mask font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                <span className="hero-beat-1-name inline-block">
                  {IDENTITY.name}
                </span>
              </h1>
            </div>
          </div>

          {/* Beat 2: Editorial Pitch, Education & Proof Hook */}
          <div className="hero-beat-2 flex flex-col gap-gutter-sm">
            <p className="font-headline text-headline-md text-light-primary text-balance">
              {IDENTITY.title}
            </p>
            <p className="font-label text-label-sm text-accent-deep">
              {IDENTITY.education}
            </p>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {IDENTITY.pitch}
            </p>
          </div>

          {/* Beat 3: Primary CTAs + Direct Contact & Action Strip */}
          <div className="hero-beat-3 flex flex-col gap-gutter-md pt-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#projects"
                className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary rounded-full px-gutter-lg py-gutter-sm hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span className="font-body text-label-lg">Explore Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                href="/thoughts"
                className="inline-flex items-center gap-gutter-xs bg-light-surface-container text-light-primary rounded-full px-gutter-lg py-gutter-sm hover:bg-light-surface-container-high transition-colors duration-state-change"
              >
                <span className="font-body text-label-lg">Read Thoughts</span>
              </Link>

              <div className="relative inline-flex items-center">
                <a
                  href={`mailto:${IDENTITY.email}`}
                  onMouseEnter={handleShowDon}
                  onMouseLeave={handleHideDon}
                  onFocus={handleShowDon}
                  onBlur={handleHideDon}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full text-light-primary hover:text-vermilion transition-colors duration-state-change font-body text-label-lg underline underline-offset-4"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {/* Single Deadpan Easter Egg Popover (ドン! DON!) */}
                <div
                  aria-hidden={!donVisible}
                  className={`pointer-events-none transition-all duration-200 absolute -top-14 left-1/2 -translate-x-1/2 z-30 frosted-glass-card bg-light-surface-container-lowest/95 rounded-xl px-gutter-md py-gutter-xs flex items-center gap-gutter-xs whitespace-nowrap ${
                    donVisible
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-1 scale-95"
                  }`}
                >
                  <span className="font-display text-title-md text-vermilion font-bold tracking-tight">
                    ドン! DON!
                  </span>
                  <span className="font-label text-label-sm text-light-secondary">
                    Even Yorozuya takes serious contracts.
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact & Action Strip */}
            <div className="frosted-glass-card bg-light-surface-container-lowest/85 rounded-2xl p-gutter-md flex flex-wrap items-center gap-gutter-sm">
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary rounded-full px-gutter-md py-gutter-xs hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-sm"
              >
                <span>Resume ↗</span>
              </a>
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs bg-light-surface-container text-light-primary rounded-full px-gutter-md py-gutter-xs hover:bg-light-surface-container-high transition-colors duration-state-change font-label text-label-sm"
              >
                <span>GitHub ↗</span>
              </a>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs bg-light-surface-container text-light-primary rounded-full px-gutter-md py-gutter-xs hover:bg-light-surface-container-high transition-colors duration-state-change font-label text-label-sm"
              >
                <span>LinkedIn ↗</span>
              </a>
              <div className="relative inline-flex items-center gap-gutter-xs bg-light-surface-container rounded-full px-gutter-md py-gutter-xs">
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="font-label text-label-sm text-light-primary hover:text-vermilion transition-colors duration-state-change"
                >
                  {IDENTITY.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-vermilion" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
                {copied && (
                  <span
                    role="status"
                    className="absolute -top-8 right-0 px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow-sm whitespace-nowrap"
                  >
                    Copied!
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                {IDENTITY.phone} • {IDENTITY.location}
              </span>
            </div>
          </div>
        </div>

        {/* Orbital Artifact Dial (Pure Sumi-Ink Geometric Crosshair) */}
        <div className="hero-beat-3 lg:col-span-5 relative flex flex-col items-center justify-center py-gutter-lg">
          <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full hairline-circle transition-transform duration-surface-enter"
              style={{ transform: `rotate(${activeOrbit.angle}deg)` }}
            >
              {HERO_ORBIT_ITEMS.map((item, idx) => {
                const isActive = idx === activeOrbitIdx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleOrbitSelect(idx)}
                    style={{ transform: `rotate(${-activeOrbit.angle}deg)` }}
                    className={`absolute ${ORBIT_POSITION_CLASSES[idx]} px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                      isActive
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-light-surface-container text-light-primary hover:bg-light-surface-container-high"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="relative flex flex-col items-center justify-center text-center px-gutter-md">
              <div className="relative w-32 h-32 rounded-full overflow-hidden bg-light-surface-container-low shadow-md ring-1 ring-light-primary/15">
                <LazyTenorEmbed
                  embedId="8826892"
                  title="Gintama Odd Jobs orbital loop"
                  eager
                  className="w-full h-full border-0 outline-none pointer-events-none scale-[1.12] grayscale-[15%] contrast-[1.04] sepia-[8%] mix-blend-multiply"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-45"
                >
                  {CompassCrosshairSvg}
                </div>
              </div>
              <span className="font-label text-label-sm text-accent-deep mt-gutter-sm">
                + {activeOrbit.detail}
              </span>
            </div>
          </div>
        </div>
      </div>

      {EdoSkylineSvg}
    </section>
  );
});

export default HeroSection;
