"use client";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  useState,
  type MouseEvent,
} from "react";

import InkBlob from "./InkBlob";

type Burst = {
  id: number;
  x: number;
  y: number;
  size: number;
};

export default function InkInteraction() {
  const [bursts, setBursts] =
    useState<Burst[]>([]);

  const handleClick = (
    event: MouseEvent<HTMLDivElement>
  ) => {
    const rect =
      event.currentTarget.getBoundingClientRect();

    const x =
      event.clientX - rect.left;

    const y =
      event.clientY - rect.top;

    const burst: Burst = {
      id: Date.now(),
      x,
      y,
      size: 180 + Math.random() * 100,
    };

    setBursts((current) => [
      ...current,
      burst,
    ]);

    window.setTimeout(() => {
      setBursts((current) =>
        current.filter(
          (item) => item.id !== burst.id
        )
      );
    }, 2200);
  };

  return (
    <div
      className="ink-interaction"
      onClick={handleClick}
      aria-hidden="true"
    >
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            className="ink-burst-container"
          >
            <InkBlob
              x={burst.x}
              y={burst.y}
              size={burst.size}
            />

            <InkBlob
              x={burst.x - 40}
              y={burst.y + 20}
              size={burst.size * 0.65}
              delay={0.08}
            />

            <InkBlob
              x={burst.x + 35}
              y={burst.y - 30}
              size={burst.size * 0.5}
              delay={0.14}
            />

            <motion.div
              className="ink-core"
              style={{
                left: burst.x,
                top: burst.y,
              }}
              initial={{
                scale: 0,
                opacity: 0.9,
              }}
              animate={{
                scale: [0, 1, 1.5],
                opacity: [0.9, 0.6, 0],
              }}
              transition={{
                duration: 1.1,
                ease: "easeOut",
              }}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}