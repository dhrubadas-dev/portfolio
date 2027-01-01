"use client";

import { profile } from "@/data/portfolio";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useRef } from "react";

const techPills = [
  {
    label: "React",
    position: "lg:top-6 lg:left-2",
    delay: "0s",
  },
  {
    label: "TypeScript",
    position: "lg:top-28 lg:right-1",
    delay: "-1.2s",
  },
  {
    label: "Node.js",
    position: "lg:top-1/2 lg:left-0",
    delay: "-2.4s",
  },
  {
    label: "PostgreSQL",
    position: "lg:right-1 lg:bottom-32",
    delay: "-3.6s",
  },
  {
    label: "Better Auth",
    position: "lg:bottom-20 lg:left-1",
    delay: "-4.8s",
  },
];

const HeroProfileCard = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const initials = getInitials(profile.name);

  useEffect(() => {
    const card = cardRef.current;

    if (!card) {
      return;
    }

    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const resetTilt = () => {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" ||
        !finePointerQuery.matches ||
        reducedMotionQuery.matches
      ) {
        return;
      }

      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `perspective(1000px) rotateX(${(y * -8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-2px)`;
    };

    card.addEventListener("pointermove", handlePointerMove);
    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointercancel", resetTilt);

    return () => {
      card.removeEventListener("pointermove", handlePointerMove);
      card.removeEventListener("pointerleave", resetTilt);
      card.removeEventListener("pointercancel", resetTilt);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[20rem]">
        <div
          ref={cardRef}
          className="glass-panel relative rounded-[1.75rem] p-4 transition-[transform,border-color,box-shadow] duration-200 ease-out will-change-transform motion-reduce:transition-none">
          <div className="relative overflow-hidden rounded-[1.35rem] border border-border/70 bg-muted">
            <div className="aspect-square w-full overflow-hidden">
              {profile.photoUrl ?
                <Image
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  width={288}
                  height={288}
                  preload
                  sizes="288px"
                  className="size-full object-cover"
                />
              : <div
                  aria-hidden="true"
                  className="flex size-full items-center justify-center bg-primary font-heading text-5xl font-semibold tracking-wide text-primary-foreground">
                  {initials}
                </div>
              }
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/45 via-transparent to-transparent"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 size-6 rounded-tl-lg border-t-2 border-l-2 border-primary/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 size-6 rounded-tr-lg border-t-2 border-r-2 border-primary/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 size-6 rounded-bl-lg border-b-2 border-l-2 border-primary/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 size-6 rounded-br-lg border-r-2 border-b-2 border-primary/80"
            />
          </div>

          <div className="relative px-2 pt-5 pb-2 text-center">
            <p className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {profile.name}
            </p>
            <p className="mt-1 font-mono text-[0.7rem] font-medium tracking-[0.18em] text-primary uppercase">
              {profile.role}
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block">
        {techPills.map((pill) => (
          <li
            key={pill.label}
            className={cn("lg:absolute", pill.position)}>
            <span
              style={{ animationDelay: pill.delay }}
              className="skill-float inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/70 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground shadow-[0_8px_24px_-12px_var(--glow-color)] backdrop-blur-xl">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--glow-strong)]"
              />
              {pill.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HeroProfileCard;
