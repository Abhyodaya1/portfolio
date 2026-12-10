"use client";

import React from "react";
import Link from "next/link";

const DOCK_ITEMS = [
  { href: "#projects", label: "Works", highlighted: false },
  { href: "#experience", label: "Journey", highlighted: false },
  { href: "#stack", label: "Craft", highlighted: false },
  { href: "#about", label: "Story", highlighted: false },
  { href: "/thoughts", label: "Thoughts", highlighted: true, isRoute: true },
] as const;

const FloatingDock = React.memo(function FloatingDock() {
  return (
    <nav
      aria-label="Bottom quick navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 frosted-dock bg-light-surface-container-lowest/85 rounded-full px-gutter-md py-gutter-xs flex items-center gap-gutter-xs md:gap-gutter-sm"
    >
      {DOCK_ITEMS.map((item) =>
        "isRoute" in item && item.isRoute ? (
          <Link
            key={item.href}
            href={item.href}
            className="px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm bg-light-primary text-light-on-primary transition-colors duration-state-change whitespace-nowrap"
          >
            {item.label}
          </Link>
        ) : (
          <a
            key={item.href}
            href={item.href}
            className="px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container/80 transition-colors duration-state-change whitespace-nowrap"
          >
            {item.label}
          </a>
        )
      )}
    </nav>
  );
});

export default FloatingDock;
