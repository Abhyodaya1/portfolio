"use client";

import React, { useEffect, useRef, useState } from "react";

const InkDivider = React.memo(function InkDivider() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setDrawn(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="w-full py-2 flex items-center justify-center overflow-hidden"
    >
      <svg viewBox="0 0 1200 18" fill="none" className="w-full h-4 opacity-40">
        <path
          d="M 10 9 Q 300 4 600 9 T 1190 9"
          stroke="#18181B"
          strokeWidth={1.2}
          strokeLinecap="round"
          className={`ink-divider-path ${drawn ? "is-drawn" : ""}`}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
});

export default InkDivider;
