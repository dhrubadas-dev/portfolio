import { buttonVariants } from "@/components/shadcnui/button";
import { Separator } from "@/components/shadcnui/separator";
import { profile } from "@/data/portfolio";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  DownloadIcon,
  GraduationCapIcon,
  MailIcon,
  MapPinIcon,
  SparklesIcon,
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

          <p className="mt-5 inline-flex max-w-full items-start gap-2 rounded-full border border-primary/25 bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-foreground">
            <span
              aria-hidden="true"
              className="mt-1 size-2 shrink-0 rounded-full bg-primary motion-safe:animate-pulse"
            />
            <span>{profile.availability}</span>
          </p>

          <div className="mt-6 max-w-xl space-y-4 text-base/7 text-muted-foreground">
            {profile.bio.map((paragraph) => (
              <p
                key={paragraph}
                className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#skills-projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-10 rounded-full px-4",
              )}>
              View my work
              <ArrowDownIcon className="size-4" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 rounded-full px-4",
              )}>
              Get in touch
              <ArrowUpRightIcon className="size-4" />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download={`${profile.name.replace(/\s+/g, "-")}-Resume.pdf`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-10 rounded-full border-primary/35 px-4 text-primary shadow-xs hover:border-primary/60 hover:bg-accent hover:text-accent-foreground dark:border-primary/35 dark:bg-input/30 dark:hover:border-primary/60 dark:hover:bg-accent dark:hover:text-accent-foreground",
                )}>
                Download CV
                <span className="sr-only"> (PDF)</span>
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
                <dd className="mt-0.5 font-medium break-all text-foreground">
                  <a
                    href={`mailto:${profile.email}`}
                    className="rounded-sm transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                    {profile.email}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </aside>
      </div>

      <div className="mx-auto mt-16 max-w-5xl px-6 sm:mt-20">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="rounded-2xl border bg-card p-6 shadow-sm lg:col-span-3">
            <h2 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <BriefcaseIcon
                className="size-4 text-primary"
                aria-hidden="true"
              />
              Experience
            </h2>
            <div className="mt-5 space-y-6">
              {profile.experience.map((job) => (
                <article key={`${job.company}-${job.role}`}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-heading text-lg font-semibold tracking-tight">
                      {job.role}
                    </h3>
                    <p className="shrink-0 font-mono text-xs text-muted-foreground">
                      {job.period}
                    </p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {job.company}
                  </p>
                  <p className="mt-3 text-sm/6 text-pretty text-muted-foreground">
                    {job.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <GraduationCapIcon
                  className="size-4 text-primary"
                  aria-hidden="true"
                />
                Education
              </h2>
              <h3 className="mt-5 font-heading text-base font-semibold tracking-tight">
                {profile.education.program}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {profile.education.institution}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                  {profile.education.period}
                </span>
                <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                  {profile.education.status}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <SparklesIcon
                  className="size-4 text-primary"
                  aria-hidden="true"
                />
                Focus
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {profile.focus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
