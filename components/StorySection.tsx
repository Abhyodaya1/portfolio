"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { CAMPUS_LEADERSHIP } from "@/data/portfolio";
import LazyTenorEmbed from "@/components/LazyTenorEmbed";

const BokutoSketchSvg = (
  <svg
    aria-hidden="true"
    viewBox="0 0 36 140"
    fill="none"
    className="hidden xl:block pointer-events-none absolute -left-10 top-8 w-8 h-32 opacity-20"
  >
    <path
      d="M18 8 C20 34 21 72 19 102 L15 102 C14 72 15 34 18 8 Z"
      stroke="#18181B"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
    <path
      d="M12 103 L22 103 M16 103 L15 130 C16 133 19 133 20 130 L19 103"
      stroke="#18181B"
      strokeWidth={1.2}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

const StorySection = React.memo(function StorySection() {
  const [varOpen, setVarOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  const handleToggleVar = useCallback(() => {
    setVarOpen((prev) => !prev);
  }, []);

  const handleToggleCampus = useCallback(() => {
    setCampusOpen((prev) => !prev);
  }, []);

  // Scroll-driven left/right center convergence
  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;
    let target = 0;
    let spring = 0;

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const convDist = Math.max(1, vh * 0.5 + rect.height * 0.5);
      target = Math.min(1, Math.max(0, (vh - rect.top) / convDist));
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      spring += (target - spring) * 0.15;
      const isMobile = window.innerWidth < 768;
      const travel = isMobile ? 36 : 140;
      const easeConv = 1 - Math.pow(1 - spring, 2.2);
      const leftX = -travel * (1 - easeConv);
      const rightX = travel * (1 - easeConv);

      if (leftRef.current) {
        leftRef.current.style.opacity = easeConv.toFixed(3);
        leftRef.current.style.transform = `translate3d(${leftX.toFixed(
          1
        )}px, 0, 0)`;
      }
      if (rightRef.current) {
        rightRef.current.style.opacity = easeConv.toFixed(3);
        rightRef.current.style.transform = `translate3d(${rightX.toFixed(
          1
        )}px, 0, 0)`;
      }

      if (Math.abs(target - spring) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-16">
      {/* Vertical Kanji Watermark: 道 (Path / Journey) */}
      <span
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none font-headline text-[12rem] leading-none text-light-primary/[0.035] absolute -right-4 top-8"
        style={{ writingMode: "vertical-rl" }}
      >
        道
      </span>

      {BokutoSketchSvg}

      <div className="w-full flex flex-col gap-gutter-xl">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div
            ref={leftRef}
            className="lg:col-span-5 flex flex-col gap-gutter-md pr-gutter-md"
          >
            <span className="font-label text-label-sm text-accent-deep uppercase">
              第二訓 — STORY &amp; MILESTONES
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary">
              Discipline forged outside the IDE.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Same work ethic as odd-jobs at 2 AM—except the client is production latency and the sugar fix is strawberry milk. Between Air Force SSB interviews, hackathon crunches, and 90-minute midfield pivots, every detour sharpened how I build software.
            </p>
            <div className="w-16 h-0.5 bg-light-primary" />
          </div>

          <div ref={rightRef} className="lg:col-span-7 flex flex-col gap-gutter-md">
            {/* 1. AFCAT 1 2026 AIR 33 */}
            <article className="frosted-glass-card-maroon bg-light-primary/95 text-light-on-primary rounded-2xl p-gutter-xl flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-accent uppercase">
                  01 // DEFENSE SERVICES · 1 AFSB DEHRADUN
                </span>
                <span className="font-label text-label-md text-accent uppercase tabular-nums">
                  AIR 33 · RECOMMENDED
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-primary">
                AFCAT 1 2026 — AIR 33 (1 AFSB Recommended)
              </h3>
              <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                Secured All India Rank 33 (AIR 33) in AFCAT 1 2026 and earned a recommendation from 1 AFSB Dehradun (after clearing AFCAT twice and CDS written). Medically out—channeling that same discipline into building resilient software and AI systems.
              </p>
            </article>

            {/* 2. Academic & Hackathon Honors */}
            <article className="frosted-glass-card bg-light-surface-container-lowest/85 rounded-2xl p-gutter-xl flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-accent-deep uppercase">
                  02 // ACADEMIC &amp; HACKATHON HONORS
                </span>
                <span className="font-label text-label-md text-light-primary uppercase">
                  GOLD MEDAL · 400+ DSA
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-primary">
                NPTEL Gold Medalist · SIH 2nd Place · Devfolio Top 10
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                NPTEL Gold Medalist in Introduction to Machine Learning; 2nd Place at Internal Smart India Hackathon (SIH); Top 10 at Devfolio BFF Hackathon (NSUT Delhi); 400+ DSA problems solved.
              </p>
            </article>

            {/* 3. Football & Pitch Mentality */}
            <article className="group relative frosted-glass-card bg-light-surface-container-low/85 rounded-2xl p-gutter-xl flex flex-col gap-gutter-sm overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-accent-deep uppercase">
                  03 // PITCH &amp; TACTICS
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    aria-pressed={varOpen}
                    onClick={handleToggleVar}
                    className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-label text-label-sm cursor-pointer transition-colors duration-state-change"
                  >
                    Replay VAR / Mood
                  </button>
                  <span className="font-label text-label-md text-light-primary uppercase">
                    CDM · UNIVERSITY &amp; DISTRICT
                  </span>
                </div>
              </div>
              <h3 className="font-headline text-headline-md text-light-primary">
                Midfield Engine · Real Madrid / FC Barcelona Follower
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty md:pr-32">
                University &amp; district-level footballer (Central Defensive Midfielder) and Real Madrid / FC Barcelona follower. Treating system architecture like a 90-minute midfield pivot—press high, recover fast, never lose possession.
              </p>

              {/* Corner Vignette Easter Egg (Tenor 25959740) */}
              <div
                aria-hidden="true"
                className={`pointer-events-none hidden sm:block absolute bottom-3 right-3 w-28 h-20 rounded-2xl overflow-hidden transition-opacity duration-300 shadow-sm ${
                  varOpen ? "opacity-90" : "opacity-0 group-hover:opacity-90"
                }`}
                style={{
                  WebkitMaskImage:
                    "radial-gradient(circle, black 68%, transparent 100%)",
                  maskImage:
                    "radial-gradient(circle, black 68%, transparent 100%)",
                }}
              >
                <LazyTenorEmbed
                  embedId="25959740"
                  title="El Clasico VAR mood"
                  className="w-full h-full border-0 outline-none pointer-events-none scale-[1.26] grayscale-[30%] contrast-[1.04] sepia-[10%] mix-blend-multiply"
                />
              </div>
            </article>
          </div>
        </div>

        {/* MMMUT Campus Leadership & Creative Track (Expandable Drawer) */}
        <div className="frosted-glass-card bg-light-surface-container-lowest/75 rounded-2xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
          <button
            type="button"
            aria-expanded={campusOpen}
            onClick={handleToggleCampus}
            className="w-full flex flex-wrap items-center justify-between gap-gutter-md text-left cursor-pointer"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-accent-deep uppercase">
                CAMPUS OPS &amp; LEADERSHIP // MMMUT GORAKHPUR
              </span>
              <h3 className="font-title text-title-lg text-light-primary">
                Cultural Synod (Abhyuday 3x), UIC → IIC (Innovision 2x) &amp; Fine Arts (4 Years)
              </h3>
            </div>
            <span className="inline-flex items-center gap-gutter-xs bg-light-surface-container text-light-primary rounded-full px-gutter-md py-gutter-xs font-label text-label-sm">
              <span>{campusOpen ? "Hide Track" : "Inspect Track"}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-state-change ${
                  campusOpen ? "rotate-180" : "rotate-0"
                }`}
                aria-hidden="true"
              />
            </span>
          </button>

          {campusOpen && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-sm">
              {CAMPUS_LEADERSHIP.map((item) => (
                <article
                  key={item.id}
                  className={`frosted-glass-card ${item.surfaceClass} rounded-xl p-gutter-lg flex flex-col gap-gutter-xs`}
                >
                  <span className="font-label text-label-sm text-accent-deep uppercase">
                    {item.eyebrow}
                  </span>
                  <h4 className="font-title text-title-md text-light-primary">
                    {item.title}
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

export default StorySection;
