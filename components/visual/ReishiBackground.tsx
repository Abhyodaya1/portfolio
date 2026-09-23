"use client";

import { useEffect, useRef } from "react";

type ParticleType = "mote" | "crystal" | "ember";

interface Particle {
  x: number;
  y: number;

  vx: number;
  vy: number;

  radius: number;
  alpha: number;

  phase: number;

  type: ParticleType;
}

export default function ReishiBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: true,
    });

    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = window.innerWidth;
    let height = window.innerHeight;

    let dpr = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    let animationFrame = 0;

    let lastTime = performance.now();

    /*
    |--------------------------------------------------------------------------
    | Mouse
    |--------------------------------------------------------------------------
    */

    const mouse = {
      x: -1000,
      y: -1000,
    };

    /*
    |--------------------------------------------------------------------------
    | Particle configuration
    |--------------------------------------------------------------------------
    */

    const getParticleCount = () => {
      if (reducedMotion.matches) {
        return 20;
      }

      if (window.innerWidth < 768) {
        return 28;
      }

      return 52;
    };

    let particles: Particle[] = [];

    /*
    |--------------------------------------------------------------------------
    | Particle factory
    |--------------------------------------------------------------------------
    */

    const createParticle = (
      spawnY = Math.random() * height
    ): Particle => {
      const random = Math.random();

      let type: ParticleType;

      if (random > 0.93) {
        type = "ember";
      } else if (random > 0.8) {
        type = "crystal";
      } else {
        type = "mote";
      }

      let radius: number;

      if (type === "crystal") {
        radius = 1.4 + Math.random() * 1.8;
      } else if (type === "ember") {
        radius = 1.2 + Math.random() * 1.5;
      } else {
        radius = 0.7 + Math.random() * 1.4;
      }

      let alpha: number;

      if (type === "ember") {
        alpha = 0.32 + Math.random() * 0.25;
      } else {
        alpha = 0.18 + Math.random() * 0.28;
      }

      return {
        x: Math.random() * width,

        y: spawnY,

        vx: (Math.random() - 0.5) * 0.18,

        vy:
          0.12 +
          Math.random() * 0.32,

        radius,

        alpha,

        phase:
          Math.random() *
          Math.PI *
          2,

        type,
      };
    };

    /*
    |--------------------------------------------------------------------------
    | Rebuild particle pool
    |--------------------------------------------------------------------------
    */

    const rebuildParticles = () => {
      particles = Array.from(
        {
          length: getParticleCount(),
        },
        () => createParticle()
      );
    };

    /*
    |--------------------------------------------------------------------------
    | Resize
    |--------------------------------------------------------------------------
    */

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width =
        Math.floor(width * dpr);

      canvas.height =
        Math.floor(height * dpr);

      canvas.style.width =
        `${width}px`;

      canvas.style.height =
        `${height}px`;

      /*
       * Important:
       *
       * Do not repeatedly call ctx.scale().
       * setTransform resets the previous transform.
       */

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );

      rebuildParticles();
    };

    /*
    |--------------------------------------------------------------------------
    | Pointer
    |--------------------------------------------------------------------------
    */

    const handlePointerMove = (
      event: PointerEvent
    ) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handlePointerLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    /*
    |--------------------------------------------------------------------------
    | Setup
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
      "pointermove",
      handlePointerMove,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    const render = (
      currentTime: number
    ) => {
      const elapsed =
        (currentTime - lastTime) /
        16.67;

      lastTime = currentTime;

      const delta = Math.min(
        elapsed,
        2
      );

      /*
       * Clear
       */

      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      /*
       * Subtle atmospheric wash
       *
       * This is intentionally extremely
       * low opacity. It gives the page
       * depth without becoming wallpaper.
       */

      const atmosphere =
        ctx.createRadialGradient(
          width * 0.72,
          height * 0.15,
          0,
          width * 0.72,
          height * 0.15,
          Math.max(
            width,
            height
          ) * 0.65
        );

      atmosphere.addColorStop(
        0,
        "rgba(105, 28, 48, 0.075)"
      );

      atmosphere.addColorStop(
        0.45,
        "rgba(72, 32, 54, 0.025)"
      );

      atmosphere.addColorStop(
        1,
        "rgba(0, 0, 0, 0)"
      );

      ctx.fillStyle =
        atmosphere;

      ctx.fillRect(
        0,
        0,
        width,
        height
      );

      /*
       * Particles
       */

      for (
        let i = 0;
        i < particles.length;
        i++
      ) {
        const particle =
          particles[i];

        /*
         * Organic movement
         */

        particle.phase +=
          0.008 * delta;

        particle.x +=
          (
            particle.vx +
            Math.sin(
              particle.phase
            ) * 0.08
          ) * delta;

        particle.y +=
          particle.vy * delta;

        /*
         * Cursor repulsion
         */

        const dx =
          particle.x -
          mouse.x;

        const dy =
          particle.y -
          mouse.y;

        const distance =
          Math.hypot(
            dx,
            dy
          );

        if (
          distance < 110 &&
          distance > 0
        ) {
          const force =
            (1 -
              distance / 110) *
            0.9;

          particle.x +=
            (dx / distance) *
            force *
            delta;

          particle.y +=
            (dy / distance) *
            force *
            delta;
        }

        /*
         * Wrap vertically
         */

        if (
          particle.y >
          height + 20
        ) {
          particles[i] =
            createParticle(-15);

          continue;
        }

        /*
         * Wrap horizontally
         */

        if (
          particle.x < -20
        ) {
          particle.x =
            width + 20;
        }

        if (
          particle.x >
          width + 20
        ) {
          particle.x = -20;
        }

        /*
         * Subtle breathing
         */

        const pulse =
          0.82 +
          Math.sin(
            particle.phase * 1.7
          ) *
            0.18;

        ctx.save();

        ctx.globalAlpha =
          particle.alpha *
          pulse;

        /*
         * Crimson ember
         */

        if (
          particle.type ===
          "ember"
        ) {
          ctx.fillStyle =
            "#b91c3c";

          ctx.shadowColor =
            "rgba(185, 28, 60, 0.55)";

          ctx.shadowBlur = 10;

          ctx.beginPath();

          ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
          );

          ctx.fill();
        }

        /*
         * Pale crystal
         */

        else if (
          particle.type ===
          "crystal"
        ) {
          ctx.fillStyle =
            "#dbeafe";

          ctx.shadowColor =
            "rgba(147, 197, 253, 0.35)";

          ctx.shadowBlur = 7;

          const size =
            particle.radius *
            1.5;

          ctx.beginPath();

          ctx.moveTo(
            particle.x,
            particle.y -
              size
          );

          ctx.lineTo(
            particle.x +
              size * 0.7,
            particle.y
          );

          ctx.lineTo(
            particle.x,
            particle.y +
              size
          );

          ctx.lineTo(
            particle.x -
              size * 0.7,
            particle.y
          );

          ctx.closePath();

          ctx.fill();
        }

        /*
         * Reishi mote
         */

        else {
          const gradient =
            ctx.createRadialGradient(
              particle.x,
              particle.y,
              0,
              particle.x,
              particle.y,
              particle.radius *
                4
            );

          gradient.addColorStop(
            0,
            "rgba(226, 232, 240, 0.8)"
          );

          gradient.addColorStop(
            0.35,
            "rgba(148, 163, 184, 0.25)"
          );

          gradient.addColorStop(
            1,
            "rgba(148, 163, 184, 0)"
          );

          ctx.fillStyle =
            gradient;

          ctx.beginPath();

          ctx.arc(
            particle.x,
            particle.y,
            particle.radius * 4,
            0,
            Math.PI * 2
          );

          ctx.fill();
        }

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
        "pointermove",
        handlePointerMove
      );

      window.removeEventListener(
        "pointerleave",
        handlePointerLeave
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

        zIndex: 0,
      }}
    />
  );
}