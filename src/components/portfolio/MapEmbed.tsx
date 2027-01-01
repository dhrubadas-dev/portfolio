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
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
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
        <p className="mt-1 max-w-xs text-sm/6 text-pretty text-muted-foreground">
          The interactive map loads from Google only when you ask for it.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          type="button"
          onClick={() => setLoaded(true)}
          className="h-9 rounded-full px-4">
          Load map
        </Button>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-9 rounded-full px-4",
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
