"use client";

import React from "react";

interface FujiSceneSvgProps {
  sunRef: React.RefObject<SVGGElement | null>;
  mountainsRef: React.RefObject<SVGGElement | null>;
  waterfallRef: React.RefObject<SVGGElement | null>;
  treesRef: React.RefObject<SVGGElement | null>;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

const FujiSceneSvg = React.memo(function FujiSceneSvg({
  sunRef,
  mountainsRef,
  waterfallRef,
  treesRef,
  svgRef,
}: FujiSceneSvgProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full flex justify-center items-end pt-gutter-sm z-0"
    >
      <div className="w-full max-w-lg md:max-w-xl scale-95 md:scale-100 fuji-mist-mask">
        <svg
          ref={svgRef}
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          className="w-full h-auto opacity-65"
        >
          {/* Layer 1 (0% -> 25%): Rising Vermilion Sun */}
          <g ref={sunRef}>
            <circle cx="320" cy="148" r="88" fill="#EF4438" fillOpacity="0.72" />
            <path
              d="M234 166 A88 88 0 1 1 406 166"
              stroke="#F05445"
              strokeOpacity="0.85"
              strokeWidth={1.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke"
            />
            <path
              d="M244 152 A78 78 0 1 1 396 148"
              stroke="#18181B"
              strokeOpacity="0.22"
              strokeWidth={1}
              strokeDasharray="5 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke"
            />
          </g>

          {/* Layer 2 (20% -> 50%): Snow-Capped Mt. Fuji & Layered Ridges */}
          <g ref={mountainsRef}>
            <path
              d="M72 302 C144 278 216 218 278 112 C290 92 298 90 320 92 C342 90 350 92 362 112 C424 218 496 278 568 302 L568 332 L72 332 Z"
              fill="#8FB3D1"
              fillOpacity="0.75"
            />
            <path
              d="M254 152 C272 162 286 148 300 160 C312 170 326 152 340 162 C354 170 368 156 386 150 L362 112 C350 92 342 90 320 92 C298 90 290 92 278 112 Z"
              fill="#FFF8F0"
              fillOpacity="0.94"
            />
            <path
              d="M72 302 C144 278 216 218 278 112 C290 92 298 90 320 92 C342 90 350 92 362 112 C424 218 496 278 568 302"
              stroke="#18181B"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-mtn-stroke"
            />
            <path
              d="M254 152 C272 162 286 148 300 160 C312 170 326 152 340 162 C354 170 368 156 386 150"
              stroke="#18181B"
              strokeWidth={1.25}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-mtn-stroke"
            />
            <path
              d="M288 108 C280 126 272 136 262 150 M306 100 C303 120 299 134 296 154 M334 100 C338 120 342 136 345 156 M352 110 C360 126 368 136 378 148"
              stroke="#18181B"
              strokeOpacity="0.55"
              strokeWidth={1.1}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-mtn-stroke"
            />

            <path
              d="M28 320 C112 280 192 268 274 298 C316 314 358 294 424 270 C492 246 554 276 614 320 L614 358 L28 358 Z"
              fill="#1E6B7B"
              fillOpacity="0.72"
            />
            <path
              d="M28 320 C112 280 192 268 274 298 C316 314 358 294 424 270 C492 246 554 276 614 320"
              stroke="#18181B"
              strokeWidth={1.4}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-mtn-stroke"
            />

            <path
              d="M40 348 C134 322 222 314 296 332 C368 348 456 318 600 348 L600 388 L40 388 Z"
              fill="#1D2B38"
              fillOpacity="0.8"
            />
            <path
              d="M40 348 C134 322 222 314 296 332 C368 348 456 318 600 348"
              stroke="#18181B"
              strokeWidth={1.3}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-mtn-stroke"
            />
          </g>

          {/* Layer 3 (45% -> 75%): Cascading Waterfall & Winding Stream */}
          <g ref={waterfallRef}>
            <path
              d="M315 166 C311 200 323 228 314 260 C306 286 324 304 310 330 C298 352 272 366 236 382 L268 384 C298 368 320 352 330 330 C342 304 326 286 332 260 C338 228 326 200 326 168 Z"
              fill="#FFF8F0"
              fillOpacity="0.88"
            />
            <path
              d="M316 168 C312 200 324 228 315 260 C308 286 325 304 311 330 C299 352 274 366 240 382"
              stroke="#18181B"
              strokeWidth={1.25}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-water-stroke"
            />
            <path
              d="M326 172 C322 202 334 228 326 260 C320 286 336 304 324 330 C314 352 294 366 268 382"
              stroke="#18181B"
              strokeOpacity="0.65"
              strokeWidth={1.1}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-water-stroke"
            />
          </g>

          {/* Layer 4 (65% -> 95%): Foreground Pine / Sakura Trees & Gliding Birds */}
          <g ref={treesRef} style={{ transformOrigin: "center center" }}>
            <path
              d="M64 364 C78 332 94 310 118 290 M94 326 C112 318 128 318 142 324"
              stroke="#1D2B38"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-tree-stroke"
            />
            <ellipse cx="106" cy="290" rx="34" ry="16" fill="#1E6B7B" fillOpacity="0.78" />
            <ellipse cx="136" cy="316" rx="26" ry="12" fill="#2D4A53" fillOpacity="0.78" />
            <circle cx="96" cy="284" r="5" fill="#F08A7E" fillOpacity="0.8" />
            <circle cx="118" cy="294" r="4" fill="#F08A7E" fillOpacity="0.75" />
            <circle cx="142" cy="312" r="4.5" fill="#F08A7E" fillOpacity="0.8" />

            <path
              d="M576 364 C560 330 544 308 518 286 M546 324 C528 316 510 316 496 322"
              stroke="#1D2B38"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-tree-stroke"
            />
            <ellipse cx="526" cy="288" rx="34" ry="16" fill="#1E6B7B" fillOpacity="0.78" />
            <ellipse cx="498" cy="314" rx="26" ry="12" fill="#2D4A53" fillOpacity="0.78" />
            <circle cx="536" cy="282" r="5" fill="#F08A7E" fillOpacity="0.8" />
            <circle cx="514" cy="292" r="4" fill="#F08A7E" fillOpacity="0.75" />
            <circle cx="492" cy="310" r="4.5" fill="#F08A7E" fillOpacity="0.8" />

            <path
              d="M448 134 C452 129 457 129 460 133 C463 129 468 129 472 134 M478 118 C481 114 485 114 487 117 C489 114 493 114 496 118 M428 152 C431 148 434 148 436 151 C438 148 441 148 444 152 M464 156 C466 153 469 153 471 155 C473 153 476 153 478 156"
              stroke="#18181B"
              strokeWidth={1.35}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className="fuji-stroke fuji-tree-stroke"
            />
          </g>
        </svg>
      </div>
    </div>
  );
});

export default FujiSceneSvg;
