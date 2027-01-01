"use client";

import { Button } from "@/components/shadcnui/button";
import { MoonStarIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

const ThemeToggleButton = () => {
  const { setTheme } = useTheme();

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={toggleTheme}
      className="size-9 rounded-full border-border bg-background/70 text-foreground shadow-xs transition-colors hover:border-primary/50 hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:border-primary/50 dark:hover:bg-accent dark:hover:text-accent-foreground">
      <SunIcon
        className="size-4 transition-transform motion-safe:group-hover/button:rotate-12 dark:hidden"
        aria-hidden="true"
      />
      <MoonStarIcon
        className="hidden size-4 transition-transform motion-safe:group-hover/button:-rotate-12 dark:block"
        aria-hidden="true"
      />
    </Button>
  );
};

export default ThemeToggleButton;
