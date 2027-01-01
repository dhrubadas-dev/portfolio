"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
};

const LINK_DISTANCE = 135;
const MAX_PARTICLES = 64;

const createGlowSprite = () => {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const context = sprite.getContext("2d");

  if (!context) {
    return sprite;
  }

  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(165, 243, 252, 1)");
  gradient.addColorStop(0.28, "rgba(34, 211, 238, 0.72)");
  gradient.addColorStop(1, "rgba(34, 211, 238, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);

  return sprite;
};

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const glowSprite = createGlowSprite();
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let animationFrame = 0;
    let lastTime = 0;
    let resizeTimer: number | undefined;

    const seedParticles = () => {
      const count = Math.min(
        MAX_PARTICLES,
        Math.max(18, Math.round((width * height) / 28000)),
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.5) * 16,
        size: 0.9 + Math.random() * 1.8,
        alpha: 0.38 + Math.random() * 0.5,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];

        for (
          let otherIndex = index + 1;
          otherIndex < particles.length;
          otherIndex += 1
        ) {
          const other = particles[otherIndex];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);

          if (distance < LINK_DISTANCE) {
            const alpha = (1 - distance / LINK_DISTANCE) * 0.16;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            context.lineWidth = 0.8;
            context.stroke();
          }
        }
      }

      for (const particle of particles) {
        const glowSize = particle.size * 7;
        context.globalAlpha = particle.alpha;
        context.drawImage(
          glowSprite,
          particle.x - glowSize / 2,
          particle.y - glowSize / 2,
          glowSize,
          glowSize,
        );
      }

      context.globalAlpha = 1;
    };

    const step = (time: number) => {
      if (document.hidden) {
        animationFrame = 0;
        return;
      }

      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      for (const particle of particles) {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        if (particle.x < -10) {
          particle.x = width + 10;
        } else if (particle.x > width + 10) {
          particle.x = -10;
        }

        if (particle.y < -10) {
          particle.y = height + 10;
        } else if (particle.y > height + 10) {
          particle.y = -10;
        }
      }

      draw();
      animationFrame = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (animationFrame || reducedMotionQuery.matches || document.hidden) {
        return;
      }

      lastTime = performance.now();
      animationFrame = window.requestAnimationFrame(step);
    };

    const stop = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reducedMotionQuery.matches) {
          draw();
        }
      }, 120);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handleMotionChange = () => {
      if (reducedMotionQuery.matches) {
        stop();
        draw();
      } else {
        start();
      }
    };

    resize();

    if (reducedMotionQuery.matches) {
      draw();
    } else {
      start();
    }

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 size-full opacity-35 dark:opacity-80"
    />
  );
};

export default ParticleBackground;
