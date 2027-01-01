"use client";

import { Button } from "@/components/shadcnui/button";
import { cn } from "@/lib/utils";
import { CheckIcon, CopyIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type CopyEmailButtonProps = {
  email: string;
};

const copyWithFallback = async (text: string) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();

  const copied = document.execCommand("copy");
  textArea.remove();

  if (!copied) {
    throw new Error("Copy failed");
  }
};

const CopyEmailButton = ({ email }: CopyEmailButtonProps) => {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyWithFallback(email);
      setCopied(true);

      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }

      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="icon-lg"
        aria-label={copied ? "Email address copied" : "Copy email address"}
        title={copied ? "Copied!" : "Copy email address"}
        onClick={handleCopy}
        className={cn(
          "glass-panel h-auto w-12 shrink-0 rounded-2xl border-border/80 bg-card/60 text-muted-foreground backdrop-blur-xl hover:border-primary/40 hover:bg-accent hover:text-accent-foreground dark:border-border/80 dark:bg-card/60 dark:hover:bg-accent",
          copied && "border-primary/50 text-primary",
        )}>
        {copied ?
          <CheckIcon
            className="size-4"
            aria-hidden="true"
          />
        : <CopyIcon
            className="size-4"
            aria-hidden="true"
          />
        }
      </Button>
      <span
        role="status"
        aria-live="polite"
        className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
};

export default CopyEmailButton;
