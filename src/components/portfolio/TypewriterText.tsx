"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

type TypewriterTextProps = {
  prefix: string;
  phrases: string[];
  className?: string;
};

const TypewriterText = ({
  prefix,
  phrases,
  className,
}: TypewriterTextProps) => {
  const [displayed, setDisplayed] = useState(phrases[0] ?? "");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (reducedMotionQuery.matches || phrases.length === 0) {
      return;
    }

    const currentPhrase = phrases[phraseIndex] ?? "";

    if (!isDeleting && displayed === currentPhrase) {
      const timeout = window.setTimeout(() => setIsDeleting(true), 1800);
      return () => window.clearTimeout(timeout);
    }

    if (isDeleting && displayed.length === 0) {
      const timeout = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      }, 160);
      return () => window.clearTimeout(timeout);
    }

    const nextLength = isDeleting ? displayed.length - 1 : displayed.length + 1;
    const timeout = window.setTimeout(
      () => setDisplayed(currentPhrase.slice(0, nextLength)),
      isDeleting ? 40 : 85,
    );

    return () => window.clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex, phrases]);

  return (
    <span className={cn("inline-flex flex-wrap items-baseline", className)}>
      <span>{prefix}</span>
      <span
        aria-hidden="true"
        className="ml-1.5 inline-flex items-baseline font-semibold text-primary">
        <span>{displayed || "\u00A0"}</span>
        <span
          aria-hidden="true"
          className="caret-blink ml-1 inline-block h-[1.05em] w-0.5 translate-y-[0.12em] rounded-full bg-primary"
        />
      </span>
      <span className="sr-only"> {phrases.join(", ")}</span>
    </span>
  );
};

export default TypewriterText;
