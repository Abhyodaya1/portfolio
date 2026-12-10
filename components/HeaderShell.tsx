"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#projects", label: "Works" },
  { href: "#experience", label: "Journey" },
  { href: "#stack", label: "Craft" },
  { href: "#about", label: "Story" },
  { href: "#blog", label: "Thoughts" },
] as const;

const HeaderShell = React.memo(function HeaderShell() {
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let current = 0.06;
    let target = 0.06;

    const updateTarget = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      target =
        docHeight > 0
          ? Math.min(1, Math.max(0.06, window.scrollY / docHeight))
          : 0.06;
    };

    const tick = () => {
      current += (target - current) * 0.14;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${current.toFixed(4)})`;
      }
      if (Math.abs(target - current) > 0.0005) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleScroll = () => {
      updateTarget();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    updateTarget();
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${target.toFixed(4)})`;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-light-surface/90 backdrop-blur-md hairline-divider-b">
      <div className="relative w-full h-0.5 bg-light-surface-container-low overflow-visible">
        <div
          ref={progressRef}
          className="relative h-full bg-light-primary origin-left flex items-center justify-end will-change-transform"
          style={{ transform: "scaleX(0.06)" }}
        >
          <span
            className="block w-2 h-2 rounded-full bg-vermilion -mr-1 shrink-0"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a href="#top" className="flex items-center gap-gutter-sm">
          <span className="font-display text-title-lg text-light-primary tracking-tight">
            {IDENTITY.brand}
          </span>
          <span
            role="status"
            aria-label="Open to engineering roles"
            className="inline-block w-2 h-2 rounded-full bg-accent"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${IDENTITY.email}`}
          className="inline-flex items-center gap-gutter-xs text-light-primary hover:text-accent-deep transition-colors duration-state-change"
        >
          <span className="font-body text-label-lg underline underline-offset-4">
            Say Hello
          </span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
});

export default HeaderShell;
