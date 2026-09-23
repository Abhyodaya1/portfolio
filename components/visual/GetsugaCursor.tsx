"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
  time: number;
}

interface Spark {
  x: number;
  y: number;

  vx: number;
  vy: number;

  size: number;

  life: number;
}

interface Burst {
  x: number;
  y: number;

  radius: number;

  opacity: number;

  angle: number;
}

export default function GetsugaCursor() {
  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    /*
     * Only run this interaction
     * when a mouse / precision pointer
     * is available.
     */

    if (
      !window
        .matchMedia(
          "(pointer: fine)"
        )
        .matches
    ) {
      return;
    }

    const canvas =
      canvasRef.current;

    if (!canvas) return;

    const ctx =
      canvas.getContext("2d", {
        alpha: true,
      });

    if (!ctx) return;

    const reducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

    let width =
      window.innerWidth;

    let height =
      window.innerHeight;

    let dpr = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    let animationFrame = 0;

    /*
    |--------------------------------------------------------------------------
    | State
    |--------------------------------------------------------------------------
    */

    const points: Point[] = [];

    const sparks: Spark[] = [];

    const bursts: Burst[] = [];

    const mouse = {
      x: -1000,
      y: -1000,
    };

    const previousMouse = {
      x: -1000,
      y: -1000,
    };

    /*
    |--------------------------------------------------------------------------
    | Resize
    |--------------------------------------------------------------------------
    */

    const resize = () => {
      width =
        window.innerWidth;

      height =
        window.innerHeight;

      dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width =
        Math.floor(
          width * dpr
        );

      canvas.height =
        Math.floor(
          height * dpr
        );

      canvas.style.width =
        `${width}px`;

      canvas.style.height =
        `${height}px`;

      /*
       * Reset the transform.
       *
       * This prevents DPR scaling
       * from accumulating after
       * repeated window resizes.
       */

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );
    };

    /*
    |--------------------------------------------------------------------------
    | Mouse movement
    |--------------------------------------------------------------------------
    */

    const handleMouseMove = (
      event: MouseEvent
    ) => {
      const x =
        event.clientX;

      const y =
        event.clientY;

      const dx =
        x -
        previousMouse.x;

      const dy =
        y -
        previousMouse.y;

      const speed =
        Math.hypot(
          dx,
          dy
        );

      mouse.x = x;
      mouse.y = y;

      /*
       * Don't generate animation
       * if reduced motion is enabled.
       */

      if (
        !reducedMotion.matches
      ) {
        points.unshift({
          x,
          y,
          time:
            performance.now(),
        });

        /*
         * Small slash debris
         */

        if (speed > 10) {
          const count =
            Math.min(
              Math.floor(
                speed / 16
              ),
              2
            );

          for (
            let i = 0;
            i < count;
            i++
          ) {
            sparks.push({
              x,
              y,

              vx:
                -dx * 0.025 +
                (Math.random() -
                  0.5) *
                  1.8,

              vy:
                -dy * 0.025 +
                (Math.random() -
                  0.5) *
                  1.8,

              size:
                0.8 +
                Math.random() *
                  1.7,

              life: 1,
            });
          }
        }
      }

      previousMouse.x = x;
      previousMouse.y = y;
    };

    /*
    |--------------------------------------------------------------------------
    | Click
    |--------------------------------------------------------------------------
    */

    const handleClick = (
      event: MouseEvent
    ) => {
      if (
        reducedMotion.matches
      ) {
        return;
      }

      bursts.push({
        x: event.clientX,

        y: event.clientY,

        radius: 8,

        opacity: 0.8,

        angle:
          Math.random() *
          Math.PI *
          2,
      });

      /*
       * Keep memory bounded.
       */

      if (
        bursts.length > 8
      ) {
        bursts.shift();
      }
    };

    /*
    |--------------------------------------------------------------------------
    | Events
    |--------------------------------------------------------------------------
    */

    resize();

    window.addEventListener(
      "resize",
      resize,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "mousemove",
      handleMouseMove,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "click",
      handleClick,
      {
        passive: true,
      }
    );

    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    const render = () => {
      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      const now =
        performance.now();

      /*
       * Remove expired trail points
       */

      while (
        points.length > 0 &&
        now -
          points[
            points.length - 1
          ].time >
          220
      ) {
        points.pop();
      }

      /*
      |--------------------------------------------------------------------------
      | Blade trail
      |--------------------------------------------------------------------------
      */

      if (
        points.length > 1 &&
        !reducedMotion.matches
      ) {
        ctx.save();

        ctx.lineCap =
          "round";

        ctx.lineJoin =
          "round";

        for (
          let i = 0;
          i <
          points.length - 1;
          i++
        ) {
          const current =
            points[i];

          const next =
            points[i + 1];

          const progress =
            1 -
            i /
              points.length;

          /*
           * Muted crimson aura
           */

          ctx.beginPath();

          ctx.moveTo(
            current.x,
            current.y
          );

          ctx.lineTo(
            next.x,
            next.y
          );

          ctx.strokeStyle =
            `rgba(157, 23, 45, ${
              progress * 0.32
            })`;

          ctx.lineWidth =
            Math.max(
              1,
              8 * progress
            );

          ctx.shadowColor =
            "rgba(157, 23, 45, 0.5)";

          ctx.shadowBlur = 12;

          ctx.stroke();

          /*
           * Thin black core
           */

          ctx.beginPath();

          ctx.moveTo(
            current.x,
            current.y
          );

          ctx.lineTo(
            next.x,
            next.y
          );

          ctx.strokeStyle =
            `rgba(8, 8, 10, ${
              progress * 0.72
            })`;

          ctx.lineWidth =
            Math.max(
              0.7,
              2.5 * progress
            );

          ctx.shadowBlur = 0;

          ctx.stroke();
        }

        ctx.restore();
      }

      /*
      |--------------------------------------------------------------------------
      | Slash debris
      |--------------------------------------------------------------------------
      */

      for (
        let i =
          sparks.length - 1;
        i >= 0;
        i--
      ) {
        const spark =
          sparks[i];

        spark.x +=
          spark.vx;

        spark.y +=
          spark.vy;

        spark.vx *=
          0.985;

        spark.vy *=
          0.985;

        spark.life -=
          0.035;

        if (
          spark.life <= 0
        ) {
          sparks.splice(
            i,
            1
          );

          continue;
        }

        ctx.save();

        ctx.globalAlpha =
          spark.life * 0.65;

        ctx.fillStyle =
          "#9f1239";

        ctx.beginPath();

        ctx.arc(
          spark.x,
          spark.y,
          spark.size *
            spark.life,
          0,
          Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
      }

      /*
      |--------------------------------------------------------------------------
      | Click crescent
      |--------------------------------------------------------------------------
      */

      for (
        let i =
          bursts.length - 1;
        i >= 0;
        i--
      ) {
        const burst =
          bursts[i];

        burst.radius += 3;

        burst.opacity -=
          0.055;

        if (
          burst.opacity <= 0
        ) {
          bursts.splice(
            i,
            1
          );

          continue;
        }

        ctx.save();

        ctx.globalAlpha =
          burst.opacity;

        /*
         * Outer crimson edge
         */

        ctx.strokeStyle =
          "rgba(159, 18, 57, 0.85)";

        ctx.shadowColor =
          "rgba(159, 18, 57, 0.4)";

        ctx.shadowBlur = 10;

        ctx.lineWidth = 1.5;

        ctx.beginPath();

        ctx.arc(
          burst.x,
          burst.y,
          burst.radius,
          burst.angle,
          burst.angle +
            Math.PI *
              1.15
        );

        ctx.stroke();

        /*
         * Black inner edge
         */

        ctx.strokeStyle =
          "rgba(12, 10, 12, 0.8)";

        ctx.shadowBlur = 0;

        ctx.lineWidth = 0.8;

        ctx.beginPath();

        ctx.arc(
          burst.x,
          burst.y,
          burst.radius - 3,
          burst.angle +
            0.08,
          burst.angle +
            Math.PI *
              1.05
        );

        ctx.stroke();

        ctx.restore();
      }

      /*
      |--------------------------------------------------------------------------
      | Minimal cursor reticle
      |--------------------------------------------------------------------------
      */

      if (
        mouse.x > 0 &&
        mouse.y > 0 &&
        !reducedMotion.matches
      ) {
        ctx.save();

        const gradient =
          ctx.createRadialGradient(
            mouse.x,
            mouse.y,
            0,
            mouse.x,
            mouse.y,
            18
          );

        gradient.addColorStop(
          0,
          "rgba(159, 18, 57, 0.24)"
        );

        gradient.addColorStop(
          0.55,
          "rgba(159, 18, 57, 0.08)"
        );

        gradient.addColorStop(
          1,
          "rgba(159, 18, 57, 0)"
        );

        ctx.fillStyle =
          gradient;

        ctx.beginPath();

        ctx.arc(
          mouse.x,
          mouse.y,
          18,
          0,
          Math.PI * 2
        );

        ctx.fill();

        /*
         * Tiny center point
         */

        ctx.fillStyle =
          "rgba(15, 15, 18, 0.85)";

        ctx.beginPath();

        ctx.arc(
          mouse.x,
          mouse.y,
          2.2,
          0,
          Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
      }

      animationFrame =
        requestAnimationFrame(
          render
        );
    };

    animationFrame =
      requestAnimationFrame(
        render
      );

    /*
    |--------------------------------------------------------------------------
    | Cleanup
    |--------------------------------------------------------------------------
    */

    return () => {
      cancelAnimationFrame(
        animationFrame
      );

      window.removeEventListener(
        "resize",
        resize
      );

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      window.removeEventListener(
        "click",
        handleClick
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",

        inset: 0,

        width: "100vw",

        height: "100vh",

        pointerEvents: "none",

        zIndex: 5,
      }}
    />
  );
}