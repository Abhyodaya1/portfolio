"use client";

import React, { useEffect, useRef, useState } from "react";

interface LazyTenorEmbedProps {
  embedId: string;
  title: string;
  className?: string;
  eager?: boolean;
  rootMargin?: string;
}

const LazyTenorEmbed = React.memo(function LazyTenorEmbed({
  embedId,
  title,
  className = "",
  eager = false,
  rootMargin = "200px",
}: LazyTenorEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(eager);

  useEffect(() => {
    if (shouldLoad) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setShouldLoad(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad, rootMargin]);

  return (
    <div ref={containerRef} className="w-full h-full">
      {shouldLoad ? (
        <iframe
          src={`https://tenor.com/embed/${embedId}`}
          title={title}
          loading="lazy"
          scrolling="no"
          frameBorder={0}
          className={className}
        />
      ) : (
        <div
          aria-hidden="true"
          className="w-full h-full bg-light-surface-container-low animate-pulse"
        />
      )}
    </div>
  );
});

export default LazyTenorEmbed;
