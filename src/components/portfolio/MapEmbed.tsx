"use client";

import { Button, buttonVariants } from "@/components/shadcnui/button";
import { cn } from "@/lib/utils";
import { ExternalLinkIcon, MapIcon } from "lucide-react";
import { useState } from "react";

type MapEmbedProps = {
  src: string;
  title: string;
  location: string;
  mapsUrl: string;
};

const MapEmbed = ({ src, title, location, mapsUrl }: MapEmbedProps) => {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0 dark:brightness-90 dark:hue-rotate-180 dark:invert"
      />
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center sm:gap-4 sm:p-6">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <MapIcon
          className="size-5"
          aria-hidden="true"
        />
      </span>
      <div>
        <p className="font-heading text-base font-semibold tracking-tight">
          {location}
        </p>
        <p className="mx-auto mt-1 max-w-xs text-sm/6 text-pretty text-muted-foreground">
          The interactive map loads from Google only when you ask for it.
        </p>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-2 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
        <Button
          type="button"
          onClick={() => setLoaded(true)}
          className="h-9 w-full rounded-full px-4 sm:w-auto">
          Load map
        </Button>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-9 w-full justify-center rounded-full border-border/80 bg-card/60 px-4 backdrop-blur-xl hover:border-primary/40 hover:bg-accent hover:text-accent-foreground sm:w-auto dark:border-border/80 dark:bg-card/60 dark:hover:bg-accent",
          )}>
          Open in Google Maps
          <span className="sr-only"> (opens in new tab)</span>
          <ExternalLinkIcon
            className="size-4"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
};

export default MapEmbed;
