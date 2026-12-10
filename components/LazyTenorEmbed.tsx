"use client";

import React, { useEffect, useRef, useState } from "react";

interface LazyTenorEmbedProps {
  embedId: string;
  title: string;
  className?: string;
  eager?: boolean;
  rootMargin?: string;
}

const LOCAL_MEDIA_MAP: Record<
  string,
  { src: string; type: "gif" | "mp4" }
> = {
  "23945774": { src: "/media/gintoki-avatar.gif", type: "gif" },
  "8826892": { src: "/media/gintama-oddjobs.mp4", type: "mp4" },
  "25959740": { src: "/media/gintoki-var.gif", type: "gif" },
};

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

  const localAsset = LOCAL_MEDIA_MAP[embedId];

  return (
    <div ref={containerRef} className="w-full h-full">
      {shouldLoad ? (
        localAsset ? (
          localAsset.type === "mp4" ? (
            <video
              src={localAsset.src}
              aria-label={title}
              autoPlay
              loop
              muted
              playsInline
              preload={eager ? "auto" : "metadata"}
              className={`object-cover ${className}`}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={localAsset.src}
              alt={title}
              decoding="async"
              fetchPriority={eager ? "high" : "low"}
              loading={eager ? "eager" : "lazy"}
              className={`object-cover ${className}`}
            />
          )
        ) : (
          <iframe
            src={`https://tenor.com/embed/${embedId}`}
            title={title}
            loading="lazy"
            scrolling="no"
            frameBorder={0}
            className={className}
          />
        )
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
