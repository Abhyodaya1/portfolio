"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

const DECK_ROTATIONS = [-1.2, 4.8, -5.6, 3.4, -4.2, 6.0, -3.1, 5.2, -4.6];
const DECK_X_OFFSETS = [0, 22, -24, 16, -18, 26, -14, 20, -22];
const DECK_Y_OFFSETS = [0, 14, -10, 24, 18, -14, 20, -16, 12];

const ProjectsShowcase = React.memo(function ProjectsShowcase() {
  const [order, setOrder] = useState<number[]>(() =>
    PROJECTS.map((_, idx) => idx)
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const throwTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const frontIdx = order[0] ?? 0;

  const selectProject = useCallback((targetIdx: number) => {
    const total = PROJECTS.length;
    const normalized = ((targetIdx % total) + total) % total;
    setOrder((prev) => {
      const pos = prev.indexOf(normalized);
      if (pos <= 0) return prev;
      return [...prev.slice(pos), ...prev.slice(0, pos)];
    });
  }, []);

  const handlePrev = useCallback(() => {
    selectProject(frontIdx - 1);
  }, [frontIdx, selectProject]);

  const handleNext = useCallback(() => {
    selectProject(frontIdx + 1);
  }, [frontIdx, selectProject]);

  // Desktop sticky scroll choreography (GPU-composited transform + step index)
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;
    let s1Target = 0;
    let s1Spring = 0;
    let lastStepIdx = -1;

    const onScroll = () => {
      if (window.innerWidth < 768) return;
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const runway = Math.max(1, section.offsetHeight - vh * 0.85);
      s1Target = Math.min(1, Math.max(0, (80 - rect.top) / runway));
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (window.innerWidth < 768) {
        rafId = 0;
        return;
      }
      s1Spring += (s1Target - s1Spring) * 0.14;
      const centerPeak = 1 - Math.abs(s1Spring - 0.5) * 2;
      const stageScale = 0.96 + centerPeak * 0.04;
      const stageX = (0.5 - s1Spring) * 24;
      stage.style.transform = `translate3d(${stageX.toFixed(
        1
      )}px, 0, 0) scale(${stageScale.toFixed(3)})`;

      if (s1Spring > 0.02 && s1Spring < 0.98) {
        const stepIdx = Math.min(
          PROJECTS.length - 1,
          Math.floor(s1Spring * PROJECTS.length)
        );
        if (stepIdx !== lastStepIdx) {
          lastStepIdx = stepIdx;
          selectProject(stepIdx);
        }
      }

      if (Math.abs(s1Target - s1Spring) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (throwTimerRef.current) clearTimeout(throwTimerRef.current);
    };
  }, [selectProject]);

  // Pointer drag/swipe/throw physics per card via direct DOM style
  const dragStateRef = useRef<{
    cardIdx: number;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    vx: number;
    dx: number;
    dy: number;
  } | null>(null);

  const handlePointerDown = useCallback(
    (cardIdx: number, e: React.PointerEvent<HTMLElement>) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a")) return;
      if (order[0] !== cardIdx) {
        selectProject(cardIdx);
      }
      const cardEl = cardRefs.current[cardIdx];
      if (!cardEl) return;
      dragStateRef.current = {
        cardIdx,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastTime: performance.now(),
        vx: 0,
        dx: 0,
        dy: 0,
      };
      cardEl.classList.add("is-dragging");
      cardEl.setPointerCapture?.(e.pointerId);
    },
    [order, selectProject]
  );

  const handlePointerMove = useCallback(
    (cardIdx: number, e: React.PointerEvent<HTMLElement>) => {
      const drag = dragStateRef.current;
      if (!drag || drag.cardIdx !== cardIdx) return;
      const cardEl = cardRefs.current[cardIdx];
      if (!cardEl) return;

      const now = performance.now();
      const dt = Math.max(8, now - drag.lastTime);
      drag.dx = e.clientX - drag.startX;
      drag.dy = (e.clientY - drag.startY) * 0.35;
      drag.vx = ((e.clientX - drag.lastX) / dt) * 1000;
      drag.lastX = e.clientX;
      drag.lastTime = now;
      const rot = drag.dx * 0.07;
      cardEl.style.transform = `translate3d(${drag.dx.toFixed(
        1
      )}px, ${drag.dy.toFixed(1)}px, 0) rotate(${rot.toFixed(
        2
      )}deg) scale(1.02)`;
    },
    []
  );

  const handlePointerEnd = useCallback((cardIdx: number) => {
    const drag = dragStateRef.current;
    if (!drag || drag.cardIdx !== cardIdx) return;
    dragStateRef.current = null;
    const cardEl = cardRefs.current[cardIdx];
    if (!cardEl) return;
    cardEl.classList.remove("is-dragging");

    if (Math.abs(drag.vx) > 400 || Math.abs(drag.dx) > 110) {
      const throwDir =
        (drag.dx !== 0 ? Math.sign(drag.dx) : Math.sign(drag.vx)) || 1;
      cardEl.style.opacity = "0";
      cardEl.style.transform = `translate3d(${throwDir * 240}px, ${
        drag.dy + 20
      }px, 0) rotate(${throwDir * 14}deg) scale(0.95)`;
      if (throwTimerRef.current) clearTimeout(throwTimerRef.current);
      throwTimerRef.current = setTimeout(() => {
        cardEl.style.opacity = "1";
        setOrder((prev) => {
          if (prev.length < 2) return prev;
          return [...prev.slice(1), prev[0]];
        });
      }, 180);
    } else {
      // Snap back to current order layout
      const pos = order.indexOf(cardIdx);
      const scale = Math.max(0.9, 1 - pos * 0.018);
      const rot = DECK_ROTATIONS[pos] ?? 0;
      const tx = DECK_X_OFFSETS[pos] ?? 0;
      const ty = DECK_Y_OFFSETS[pos] ?? 0;
      cardEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale.toFixed(
        3
      )})`;
    }
  }, [order]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-gutter-lg md:min-h-[135vh]"
    >
      {/* Large Vertical Kanji Watermark (魂 · Soul) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -left-8 top-12 font-display text-[11rem] leading-none text-light-primary opacity-[0.04] z-0"
      >
        魂
      </div>

      <div className="md:sticky md:top-20 flex flex-col gap-gutter-lg relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md hairline-divider-b pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-accent-deep uppercase">
              序訓 — SELECTED WORKS // ENGINEERING
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary">
              What I Build
            </h2>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-light-secondary tabular-nums">
              {String(frontIdx + 1).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Left Rail: All 9 Projects */}
          <div className="lg:col-span-6 flex flex-col">
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === frontIdx;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => selectProject(idx)}
                  className={`project-rail-item katana-card text-left py-gutter-sm px-gutter-md hairline-divider-b flex items-start justify-between gap-gutter-md cursor-pointer ${
                    idx === 0 ? "rounded-t-xl" : ""
                  } ${
                    isSelected
                      ? "bg-light-surface-container-low"
                      : "hover:bg-light-surface-container-low"
                  }`}
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="font-label text-label-sm text-accent-deep tabular-nums">
                        {project.index}
                      </span>
                      <h3 className="font-title text-title-md text-light-primary">
                        {project.name}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {project.shortDesc}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-secondary shrink-0">
                    {project.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Bundled Interactive Project Deck */}
          <div className="lg:col-span-6 flex items-center">
            <div ref={stageRef} className="deck-stage w-full">
              {PROJECTS.map((project, cardIdx) => {
                const pos = order.indexOf(cardIdx);
                const scale = Math.max(0.9, 1 - pos * 0.018);
                const rot = DECK_ROTATIONS[pos] ?? 0;
                const tx = DECK_X_OFFSETS[pos] ?? 0;
                const ty = DECK_Y_OFFSETS[pos] ?? 0;

                return (
                  <article
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[cardIdx] = el;
                    }}
                    onPointerDown={(e) => handlePointerDown(cardIdx, e)}
                    onPointerMove={(e) => handlePointerMove(cardIdx, e)}
                    onPointerUp={() => handlePointerEnd(cardIdx)}
                    onPointerCancel={() => handlePointerEnd(cardIdx)}
                    style={{
                      position: pos === 0 ? "relative" : "absolute",
                      inset: pos > 0 ? 0 : undefined,
                      zIndex: PROJECTS.length - pos,
                      opacity: 1,
                      transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale.toFixed(
                        3
                      )})`,
                    }}
                    className={`katana-card deck-card paper-card ${project.surfaceClass} rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-xl min-h-[360px] cursor-grab`}
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-sm text-accent-deep tabular-nums uppercase">
                          {`${project.index} // ${project.category}`}
                        </span>
                        <span className="font-label text-label-sm text-light-primary uppercase">
                          {project.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary">
                        {project.name}
                      </h3>
                      <p className="font-label text-label-md text-light-secondary">
                        {project.techStack}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {project.fullDesc}
                      </p>
                    </div>

                    <div className="pt-gutter-md hairline-divider-b flex items-center justify-between gap-gutter-md">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary rounded-full px-gutter-lg py-gutter-sm hover:bg-light-primary-container transition-colors duration-state-change"
                      >
                        <span className="font-body text-label-lg">
                          View Repository
                        </span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <span className="font-label text-label-sm text-light-secondary uppercase">
                        SWIPE OR CLICK RAIL
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default ProjectsShowcase;
