"use client";

import { motion } from "framer-motion";

type InkBlobProps = {
  x: number;
  y: number;
  size?: number;
  delay?: number;
};

export default function InkBlob({
  x,
  y,
  size = 220,
  delay = 0,
}: InkBlobProps) {
  return (
    <motion.svg
      className="ink-blob"
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{
        left: x,
        top: y,
      }}
      initial={{
        scale: 0,
        rotate: -20,
        opacity: 0,
      }}
      animate={{
        scale: [0, 0.65, 1.05, 1.4],
        rotate: [-20, 5, -8, 15],
        opacity: [0, 0.95, 0.8, 0],
      }}
      transition={{
        duration: 1.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <path
        d="
          M101 8
          C128 11 144 29 170 43
          C193 56 198 82 187 105
          C178 126 193 148 169 169
          C148 187 126 180 102 191
          C77 202 57 185 39 173
          C18 159 14 137 9 112
          C4 87 17 65 35 48
          C54 29 76 4 101 8Z
        "
        fill="currentColor"
      />
    </motion.svg>
  );
}