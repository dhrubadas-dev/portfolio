"use client";

import { useEffect, useRef } from "react";

const CURSOR_SIZE = 36;

const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!glow || !finePointerQuery.matches || reducedMotionQuery.matches) {
      return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let hasMoved = false;
    let animationFrame = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      glow.style.transform = `translate3d(${currentX - CURSOR_SIZE / 2}px, ${
        currentY - CURSOR_SIZE / 2
      }px, 0)`;
      animationFrame = window.requestAnimationFrame(render);
    };

    const handleMove = (event: PointerEvent) => {
      if (
        reducedMotionQuery.matches ||
        !finePointerQuery.matches ||
        event.pointerType === "touch"
      ) {
        glow.style.opacity = "0";
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
        glow.style.opacity = "1";
      }
    };

    const handleLeave = () => {
      glow.style.opacity = "0";
    };

    animationFrame = window.requestAnimationFrame(render);
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] size-9 rounded-full border border-primary/45 bg-primary/10 opacity-0 shadow-[0_0_32px_var(--glow-strong)] will-change-transform"
    />
  );
};

export default CursorGlow;
