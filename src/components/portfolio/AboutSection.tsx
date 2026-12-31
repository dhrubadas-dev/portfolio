import { buttonVariants } from "@/components/shadcnui/button";
import { Separator } from "@/components/shadcnui/separator";
import { profile } from "@/data/portfolio";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  MailIcon,
  MapPinIcon,
} from "lucide-react";
import Image from "next/image";

const AboutSection = () => {
  const initials = getInitials(profile.name);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="pt-12 pb-20 sm:pt-16 sm:pb-28">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
            01 / Introduction
          </p>
          <p className="mt-6 text-sm font-medium text-muted-foreground">
            Hello, I am
          </p>
          <h1
            id="about-heading"
            className="mt-2 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 font-heading text-xl font-medium text-primary sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-6 max-w-xl text-base/7 text-pretty text-muted-foreground">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#skills-projects"
              className={buttonVariants({
                size: "lg",
                className: "h-10 px-4",
              })}>
              View my work
              <ArrowDownIcon className="size-4" />
            </a>
            <a
              href="#contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "h-10 px-4",
              })}>
              Get in touch
              <ArrowUpRightIcon className="size-4" />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-10 rounded-full border-primary/35 px-4 text-primary shadow-xs hover:border-primary/60 hover:bg-accent hover:text-accent-foreground dark:border-primary/35 dark:bg-input/30 dark:hover:border-primary/60 dark:hover:bg-accent dark:hover:text-accent-foreground",
                )}>
                Download CV
                <DownloadIcon className="size-4" />
              </a>
            )}
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-3xl border bg-card p-6 shadow-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 size-44 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative flex items-center gap-4">
            {profile.photoUrl ?
              <Image
                src={profile.photoUrl}
                alt={`Portrait of ${profile.name}`}
                width={96}
                height={96}
                preload
                className="size-24 shrink-0 rounded-2xl object-cover ring-1 ring-border"
              />
            : <div
                aria-hidden="true"
                className="flex size-24 shrink-0 items-center justify-center rounded-2xl bg-primary font-heading text-2xl font-semibold tracking-wide text-primary-foreground shadow-sm">
                {initials}
              </div>
            }
            <div className="min-w-0">
              <p className="font-heading text-lg font-semibold tracking-tight">
                {profile.name}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {profile.role}
              </p>
            </div>
          </div>

          <Separator className="my-6" />

          <dl className="relative space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <MapPinIcon
                  className="size-4"
                  aria-hidden="true"
                />
              </span>
              <div>
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Location
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {profile.location}
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <MailIcon
                  className="size-4"
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Email
                </dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  <a
                    href={`mailto:${profile.email}`}
                    className="transition-colors hover:text-primary">
                    {profile.email}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
};

export default AboutSection;
