"use client";

import React from "react";
import {
  TECH_TILES_ROW_1,
  TECH_TILES_ROW_2,
  type TechTile,
} from "@/data/portfolio";

const GROUP_DOT_CLASS: Record<TechTile["group"], string> = {
  "Frontend & Mobile": "bg-light-primary",
  "Backend & Data": "bg-vermilion",
  "AI & Vision": "bg-accent",
  "Systems & Cloud": "bg-light-tertiary-container",
};

const TilePill = React.memo(function TilePill({ tile }: { tile: TechTile }) {
  return (
    <div className="shrink-0 inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-xl bg-light-surface-container-lowest/90 shadow-sm border border-light-primary/8 hover:border-light-primary/25 transition-colors duration-state-change select-none">
      <span
        aria-hidden="true"
        className={`w-1.5 h-1.5 rounded-full ${GROUP_DOT_CLASS[tile.group]}`}
      />
      <span className="font-label text-label-sm text-light-primary whitespace-nowrap">
        {tile.name}
      </span>
    </div>
  );
});

const TechMarqueeTiles = React.memo(function TechMarqueeTiles() {
  return (
    <div
      aria-label="Technologies worked on"
      className="relative z-10 flex flex-col gap-gutter-sm py-gutter-xs overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
      }}
    >
      <div className="marquee-container overflow-hidden">
        <div className="marquee-track-left gap-gutter-sm">
          {[...TECH_TILES_ROW_1, ...TECH_TILES_ROW_1].map((tile, idx) => (
            <TilePill key={`r1-${tile.name}-${idx}`} tile={tile} />
          ))}
        </div>
      </div>

      <div className="marquee-container overflow-hidden">
        <div className="marquee-track-right gap-gutter-sm">
          {[...TECH_TILES_ROW_2, ...TECH_TILES_ROW_2].map((tile, idx) => (
            <TilePill key={`r2-${tile.name}-${idx}`} tile={tile} />
          ))}
        </div>
      </div>
    </div>
  );
});

export default TechMarqueeTiles;
