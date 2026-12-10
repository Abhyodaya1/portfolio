"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Layers, Pencil } from "lucide-react";
import { EXPERIENCES, STACK_LAYERS } from "@/data/portfolio";
import TechMarqueeTiles from "@/components/TechMarqueeTiles";

const FujiSceneSvg = dynamic(() => import("@/components/FujiSceneSvg"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="w-full max-w-lg md:max-w-xl h-56 mx-auto rounded-2xl bg-light-surface-container-low/40 animate-pulse"
    />
  ),
});

const STACK_ROTATIONS = [1.0, -5.2, 4.6, -3.4];
const STACK_X_OFFSETS = [0, -22, 24, -14];
const STACK_Y_OFFSETS = [0, 14, -12, 22];

function mapCraftDwell(p: number): number {
  if (p <= 0.18) return 0;
  if (p <= 0.28) return (p - 0.18) / 0.1;
  if (p <= 0.46) return 1;
  if (p <= 0.56) return 1 + (p - 0.46) / 0.1;
  if (p <= 0.74) return 2;
  if (p <= 0.84) return 2 + (p - 0.74) / 0.1;
  return 3;
}

const BackArrowSketchSvg = (
  <svg aria-hidden="true" viewBox="0 0 48 20" fill="none" className="w-10 h-5 shrink-0">
    <path
      d="M44 10C32 4 18 4 4 11M4 11L11 5M4 11L11 16"
      stroke="#8C4A12"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

const ExperienceCraftSection = React.memo(function ExperienceCraftSection() {
  const [deckOrder, setDeckOrder] = useState<number[]>(() =>
    STACK_LAYERS.map((_, i) => i)
  );
  const [isSpread, setIsSpread] = useState(false);
  const [typedTexts, setTypedTexts] = useState<Record<number, string>>({});

  const expSectionRef = useRef<HTMLElement | null>(null);
  const expCardRefs = useRef<(HTMLElement | null)[]>([]);
  const stackSectionRef = useRef<HTMLDivElement | null>(null);
  const stackStickyRef = useRef<HTMLDivElement | null>(null);
  const deckStageRef = useRef<HTMLDivElement | null>(null);
  const stackCardRefs = useRef<(HTMLElement | null)[]>([]);

  const fujiSvgRef = useRef<SVGSVGElement | null>(null);
  const fujiSunRef = useRef<SVGGElement | null>(null);
  const fujiMtnRef = useRef<SVGGElement | null>(null);
  const fujiWaterRef = useRef<SVGGElement | null>(null);
  const fujiTreeRef = useRef<SVGGElement | null>(null);

  const writeTimersRef = useRef<Record<number, ReturnType<typeof setInterval>>>({});
  const throwTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const frontIdx = deckOrder[0] ?? 0;

  const bringCardToFront = useCallback((targetIdx: number) => {
    setDeckOrder((prev) => {
      const pos = prev.indexOf(targetIdx);
      if (pos <= 0) return prev;
      return [...prev.slice(pos), ...prev.slice(0, pos)];
    });
  }, []);

  const cycleDeckNext = useCallback(() => {
    setIsSpread(false);
    setDeckOrder((prev) =>
      prev.length < 2 ? prev : [...prev.slice(1), prev[0]]
    );
  }, []);

  const handleToggleSpread = useCallback(() => {
    setIsSpread((prev) => !prev);
  }, []);

  const handlePillClick = useCallback(
    (idx: number) => {
      setIsSpread(false);
      bringCardToFront(idx);
    },
    [bringCardToFront]
  );

  const handleStackCardClick = useCallback((idx: number) => {
    const fullText = STACK_LAYERS[idx]?.fullText ?? "";
    if (!fullText) return;

    const existing = writeTimersRef.current[idx];
    if (existing) clearInterval(existing);

    let charIdx = 0;
    setTypedTexts((prev) => ({ ...prev, [idx]: "" }));

    writeTimersRef.current[idx] = setInterval(() => {
      charIdx += 2;
      if (charIdx >= fullText.length) {
        setTypedTexts((prev) => ({ ...prev, [idx]: fullText }));
        clearInterval(writeTimersRef.current[idx]);
        delete writeTimersRef.current[idx];
      } else {
        setTypedTexts((prev) => ({ ...prev, [idx]: fullText.slice(0, charIdx) }));
      }
    }, 16);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    const timers = writeTimersRef.current;
    return () => {
      Object.values(timers).forEach(clearInterval);
      if (throwTimerRef.current) clearTimeout(throwTimerRef.current);
    };
  }, []);

  // Experience cards IntersectionObserver reveal
  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (
      reducedMotion ||
      typeof IntersectionObserver === "undefined" ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el.dataset.revealed === "true") continue;
          el.dataset.revealed = "true";
          const dir = el.dataset.reveal === "right" ? 40 : -40;
          el.animate(
            [
              { opacity: 0.15, transform: `translateX(${dir}px)` },
              { opacity: 1, transform: "translateX(0px)" },
            ],
            {
              duration: 620,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both",
            }
          );
          observer.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );

    expCardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll choreography for Experience parallax + Craft Deck peel + Progressive Mt. Fuji build
  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;
    let s3Target = 0;
    let s3Spring = 0;
    let lastStackIdx = -1;

    const prepLengths = (selector: string) => {
      const svg = fujiSvgRef.current;
      if (!svg) return [];
      return Array.from(svg.querySelectorAll<SVGGeometryElement>(selector)).map(
        (el) => {
          let len = 400;
          try {
            if (typeof el.getTotalLength === "function") {
              len = Math.max(40, el.getTotalLength());
            }
          } catch {
            // ignore
          }
          el.style.strokeDasharray = String(len);
          return { el, len };
        }
      );
    };

    const onScroll = () => {
      const vh = window.innerHeight;
      const stackEl = stackSectionRef.current;
      if (stackEl) {
        const stRect = stackEl.getBoundingClientRect();
        const runway3 = Math.max(1, stackEl.offsetHeight - vh * 0.85);
        s3Target = Math.min(1, Math.max(0, (96 - stRect.top) / runway3));
      }

      if (window.innerWidth >= 768 && expSectionRef.current) {
        const eRect = expSectionRef.current.getBoundingClientRect();
        if (eRect.bottom > 0 && eRect.top < vh) {
          const centerNorm =
            (eRect.top + eRect.height * 0.35 - vh * 0.5) / (vh * 0.65);
          const clamped = Math.max(-1, Math.min(1, centerNorm));
          expCardRefs.current.forEach((card, i) => {
            if (!card) return;
            const dir = EXPERIENCES[i]?.expDir ?? 1;
            const yShift = clamped * 14 * dir;
            const scale = 1 - Math.abs(clamped) * 0.025;
            card.style.transform = `translate3d(0, ${yShift.toFixed(
              1
            )}px, 0) scale(${scale.toFixed(3)})`;
          });
        }
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (window.scrollY > 30) {
        s3Spring += (s3Target - s3Spring) * 0.16;

        const mtnStrokes = prepLengths(".fuji-mtn-stroke");
        const waterStrokes = prepLengths(".fuji-water-stroke");
        const treeStrokes = prepLengths(".fuji-tree-stroke");

        // 0% -> 25%: Rising sun
        const sunP = Math.min(1, Math.max(0, s3Spring / 0.25));
        if (fujiSunRef.current) {
          fujiSunRef.current.style.opacity = sunP.toFixed(3);
          fujiSunRef.current.style.transform = `translate3d(0, ${(
            (1 - sunP) *
            30
          ).toFixed(1)}px, 0)`;
        }

        // 20% -> 50%: Mt. Fuji & ridges
        const mtnP = Math.min(1, Math.max(0, (s3Spring - 0.2) / 0.3));
        if (fujiMtnRef.current) {
          fujiMtnRef.current.style.opacity = mtnP.toFixed(3);
          fujiMtnRef.current.style.transform = `translate3d(0, ${(
            (1 - mtnP) *
            20
          ).toFixed(1)}px, 0)`;
        }
        mtnStrokes.forEach(({ el, len }) => {
          el.style.strokeDashoffset = (len * (1 - mtnP)).toFixed(1);
        });

        // 45% -> 75%: Waterfall
        const waterP = Math.min(1, Math.max(0, (s3Spring - 0.45) / 0.3));
        if (fujiWaterRef.current) {
          const clipBottom = ((1 - waterP) * 100).toFixed(1);
          fujiWaterRef.current.style.clipPath = `inset(0 0 ${clipBottom}% 0)`;
          fujiWaterRef.current.style.opacity = waterP > 0 ? "1" : "0";
        }
        waterStrokes.forEach(({ el, len }) => {
          el.style.strokeDashoffset = (len * (1 - waterP)).toFixed(1);
        });

        // 65% -> 95%: Trees & birds
        const treeP = Math.min(1, Math.max(0, (s3Spring - 0.65) / 0.3));
        if (fujiTreeRef.current) {
          const treeScale = 0.94 + treeP * 0.06;
          fujiTreeRef.current.style.opacity = treeP.toFixed(3);
          fujiTreeRef.current.style.transform = `scale(${treeScale.toFixed(
            3
          )})`;
        }
        treeStrokes.forEach(({ el, len }) => {
          el.style.strokeDashoffset = (len * (1 - treeP)).toFixed(1);
        });

        // Craft Exit (86% -> 100%)
        if (stackStickyRef.current) {
          const exitCraft = Math.min(1, Math.max(0, (s3Spring - 0.86) / 0.14));
          const craftOp = 1 - exitCraft * 0.88;
          const craftScale = 1 - exitCraft * 0.03;
          stackStickyRef.current.style.opacity = craftOp.toFixed(3);
          stackStickyRef.current.style.transform = `scale(${craftScale.toFixed(
            3
          )})`;
        }

        if (window.innerWidth >= 768 && deckStageRef.current && !isSpread) {
          const dwellVal = mapCraftDwell(s3Spring);
          const centerPeak = 1 - Math.abs(s3Spring - 0.5) * 2;
          const stageScale = 0.96 + centerPeak * 0.04;
          const stageX = (0.5 - s3Spring) * 18;
          deckStageRef.current.style.transform = `translate3d(${stageX.toFixed(
            1
          )}px, 0, 0) scale(${stageScale.toFixed(3)})`;

          if (s3Spring > 0.02 && s3Spring < 0.98) {
            const stackIdx = Math.min(
              STACK_LAYERS.length - 1,
              Math.round(dwellVal)
            );
            if (stackIdx !== lastStackIdx) {
              lastStackIdx = stackIdx;
              bringCardToFront(stackIdx);
            }
          }
        }
      }

      if (Math.abs(s3Target - s3Spring) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [bringCardToFront, isSpread]);

  // Pointer drag for stack cards
  const dragRef = useRef<{
    cardIdx: number;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    vx: number;
    dx: number;
    dy: number;
  } | null>(null);

  const handleCardPointerDown = useCallback(
    (cardIdx: number, e: React.PointerEvent<HTMLElement>) => {
      if (isSpread) return;
      if (deckOrder[0] !== cardIdx) {
        bringCardToFront(cardIdx);
      }
      const el = stackCardRefs.current[cardIdx];
      if (!el) return;
      dragRef.current = {
        cardIdx,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastTime: performance.now(),
        vx: 0,
        dx: 0,
        dy: 0,
      };
      el.classList.add("is-dragging");
      el.setPointerCapture?.(e.pointerId);
    },
    [bringCardToFront, deckOrder, isSpread]
  );

  const handleCardPointerMove = useCallback(
    (cardIdx: number, e: React.PointerEvent<HTMLElement>) => {
      const d = dragRef.current;
      if (!d || d.cardIdx !== cardIdx) return;
      const el = stackCardRefs.current[cardIdx];
      if (!el) return;

      const now = performance.now();
      const dt = Math.max(8, now - d.lastTime);
      d.dx = e.clientX - d.startX;
      d.dy = (e.clientY - d.startY) * 0.35;
      d.vx = ((e.clientX - d.lastX) / dt) * 1000;
      d.lastX = e.clientX;
      d.lastTime = now;
      const rot = d.dx * 0.08;
      el.style.transform = `translate3d(${d.dx.toFixed(
        1
      )}px, ${d.dy.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(1.03)`;
    },
    []
  );

  const handleCardPointerEnd = useCallback(
    (cardIdx: number) => {
      const d = dragRef.current;
      if (!d || d.cardIdx !== cardIdx) return;
      dragRef.current = null;
      const el = stackCardRefs.current[cardIdx];
      if (!el) return;
      el.classList.remove("is-dragging");

      if (Math.abs(d.vx) > 400 || Math.abs(d.dx) > 110) {
        const throwDir =
          (d.dx !== 0 ? Math.sign(d.dx) : Math.sign(d.vx)) || 1;
        el.style.opacity = "0";
        el.style.transform = `translate3d(${throwDir * 240}px, ${
          d.dy + 20
        }px, 0) rotate(${throwDir * 16}deg) scale(0.95)`;
        if (throwTimerRef.current) clearTimeout(throwTimerRef.current);
        throwTimerRef.current = setTimeout(() => {
          el.style.opacity = "1";
          cycleDeckNext();
        }, 180);
      } else {
        const pos = deckOrder.indexOf(cardIdx);
        const scale = Math.max(0.91, 1 - pos * 0.025);
        const rot = STACK_ROTATIONS[pos] ?? 0;
        const tx = STACK_X_OFFSETS[pos] ?? 0;
        const ty = STACK_Y_OFFSETS[pos] ?? 0;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale.toFixed(
          3
        )})`;
      }
    },
    [cycleDeckNext, deckOrder]
  );

  return (
    <section
      ref={expSectionRef}
      id="experience"
      className="relative flex flex-col gap-gutter-xl py-gutter-lg"
    >
      {/* Vertical Kanji Watermark: 侍 (Samurai / Craft) */}
      <span
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none font-headline text-[12rem] leading-none text-light-primary/[0.035] absolute -right-4 top-6"
        style={{ writingMode: "vertical-rl" }}
      >
        侍
      </span>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md hairline-divider-b pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-accent-deep uppercase">
            第一訓 — CRAFT &amp; TRACK RECORD
          </span>
          <h2 className="font-headline text-headline-lg text-light-primary">
            Experience &amp; Craft
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
          Production mobile, legal-tech pipelines, and modular engineering systems. Click any craft card to write its full stack.
        </p>
      </div>

      {/* Modular Experience Row (3 equal-height paper cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.id}
            ref={(el) => {
              expCardRefs.current[idx] = el;
            }}
            data-reveal={exp.revealDir}
            className={`paper-card ${exp.surfaceClass} rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg`}
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-accent-deep uppercase">
                  {exp.period}
                </span>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  {exp.tag}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-primary">
                {exp.company}
              </h3>
              <p className="font-label text-label-sm text-light-secondary">
                {exp.roleAndStack}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {exp.summary}
              </p>
            </div>
            <div className="pt-gutter-md hairline-divider-b flex items-center justify-between gap-gutter-sm">
              {exp.footerLink ? (
                <a
                  href={exp.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-sm text-light-primary hover:text-vermilion underline underline-offset-4 transition-colors duration-state-change"
                >
                  {exp.footerLeft}
                </a>
              ) : (
                <span className="font-label text-label-sm text-light-secondary">
                  {exp.footerLeft}
                </span>
              )}
              <span className="font-label text-label-sm text-light-primary">
                {exp.footerRight}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* VIEWPORT-PINNED TECH STACK DECK + FUJI SANCTUARY */}
      <div ref={stackSectionRef} id="stack" className="relative md:min-h-[240vh]">
        <div
          ref={stackStickyRef}
          className="relative md:sticky md:top-20 flex flex-col gap-gutter-lg pt-gutter-md"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left-Corner Interactive Card Deck */}
            <div className="lg:col-span-6">
              <div
                ref={deckStageRef}
                className={
                  isSpread
                    ? "w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
                    : "deck-stage w-full"
                }
              >
                {STACK_LAYERS.map((layer, cardIdx) => {
                  const pos = deckOrder.indexOf(cardIdx);
                  const scale = Math.max(0.91, 1 - pos * 0.025);
                  const rot = STACK_ROTATIONS[pos] ?? 0;
                  const tx = STACK_X_OFFSETS[pos] ?? 0;
                  const ty = STACK_Y_OFFSETS[pos] ?? 0;
                  const bodyText = typedTexts[cardIdx] ?? layer.previewText;

                  return (
                    <article
                      key={layer.id}
                      ref={(el) => {
                        stackCardRefs.current[cardIdx] = el;
                      }}
                      onClick={() => handleStackCardClick(cardIdx)}
                      onPointerDown={(e) => handleCardPointerDown(cardIdx, e)}
                      onPointerMove={(e) => handleCardPointerMove(cardIdx, e)}
                      onPointerUp={() => handleCardPointerEnd(cardIdx)}
                      onPointerCancel={() => handleCardPointerEnd(cardIdx)}
                      style={
                        isSpread
                          ? undefined
                          : {
                              position: pos === 0 ? "relative" : "absolute",
                              inset: pos > 0 ? 0 : undefined,
                              zIndex: STACK_LAYERS.length - pos,
                              opacity: 1,
                              transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale.toFixed(
                                3
                              )})`,
                            }
                      }
                      className={`deck-card paper-card ${layer.surfaceClass} rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-md cursor-grab`}
                    >
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-sm text-accent-deep uppercase">
                          {layer.eyebrow}
                        </span>
                        <Pencil
                          className="w-4 h-4 text-accent-deep"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-headline text-headline-md text-light-primary">
                          {layer.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {bodyText}
                        </p>
                      </div>
                      <div className="pt-gutter-sm hairline-divider-b flex items-center justify-between">
                        <span className="font-label text-label-sm text-light-secondary">
                          SWIPE OR CLICK TO WRITE
                        </span>
                        <span className="font-label text-label-sm text-light-primary">
                          {layer.index}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right Legend & Deck Controls */}
            <div className="relative z-10 lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                {BackArrowSketchSvg}
                <span className="font-label text-label-sm text-accent-deep uppercase">
                  DRAG OR SWIPE CARDS · SCROLL TO PEEL
                </span>
              </div>

              <h3 className="font-headline text-headline-md text-light-primary">
                Core Engineering Stack
              </h3>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Fling any card left or right to cycle through the deck, click a pill to bring that layer forward, or spread all four cards at once.
              </p>

              <div className="flex flex-wrap gap-gutter-xs">
                {STACK_LAYERS.map((layer, idx) => {
                  const isActive = idx === frontIdx;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => handlePillClick(idx)}
                      className={`rounded-full px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                        isActive
                          ? "bg-light-primary text-light-on-primary"
                          : "bg-light-surface-container text-light-primary hover:bg-light-surface-container-high"
                      }`}
                    >
                      {layer.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleToggleSpread}
                  className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary rounded-full px-gutter-lg py-gutter-sm hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span className="font-body text-label-lg">
                    {isSpread ? "Bundle Deck" : "Spread All"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={cycleDeckNext}
                  className="inline-flex items-center gap-gutter-xs bg-light-surface-container text-light-primary rounded-full px-gutter-md py-gutter-sm hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
                >
                  <span className="font-body text-label-lg">Cycle Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <TechMarqueeTiles />

          <FujiSceneSvg
            svgRef={fujiSvgRef}
            sunRef={fujiSunRef}
            mountainsRef={fujiMtnRef}
            waterfallRef={fujiWaterRef}
            treesRef={fujiTreeRef}
          />
        </div>
      </div>
    </section>
  );
});

export default ExperienceCraftSection;
