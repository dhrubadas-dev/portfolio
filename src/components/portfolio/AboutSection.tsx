import { buttonVariants } from "@/components/shadcnui/button";
import HeroProfileCard from "@/components/portfolio/HeroProfileCard";
import TypewriterText from "@/components/portfolio/TypewriterText";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  DownloadIcon,
  GraduationCapIcon,
  MapPinIcon,
  SparklesIcon,
} from "lucide-react";

const typewriterPhrases = [
  "Full-Stack Development",
  "React & Next.js",
  "Node.js & PostgreSQL",
];

const secondaryButtonStyles =
  "h-11 rounded-full border-border/80 bg-card/60 px-5 text-foreground shadow-sm backdrop-blur-md hover:border-primary/40 hover:bg-accent hover:text-accent-foreground dark:border-border/80 dark:bg-card/60 dark:hover:border-primary/40 dark:hover:bg-accent dark:hover:text-accent-foreground";

const badgeStyles =
  "inline-flex max-w-full items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-xl";

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-x-10 lg:gap-y-0 xl:gap-x-14">
        <div className="hero-enter relative z-10 min-w-0 lg:col-start-1 lg:row-start-1 lg:self-start">
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-primary/25 bg-card/60 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-[0_0_30px_-12px_var(--glow-strong)] backdrop-blur-xl">
            <span className="relative flex size-2 shrink-0">
              <span
                aria-hidden="true"
                className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex size-2 rounded-full bg-primary shadow-[0_0_10px_var(--glow-strong)]"
              />
            </span>
            {profile.role}
          </div>

          <h1
            id="about-heading"
            className="mt-6 font-heading text-4xl font-bold tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05] xl:text-6xl">
            Hi, I&apos;m{" "}
            <span className="text-glow-primary">{profile.name}</span>
          </h1>

          <p className="mt-4 font-heading text-lg font-medium text-muted-foreground sm:text-xl">
            <TypewriterText
              prefix="I specialize in"
              phrases={typewriterPhrases}
            />
          </p>

          <div className="mt-6 max-w-xl space-y-3 text-sm/6 text-muted-foreground sm:text-base/7">
            {profile.bio.map((paragraph) => (
              <p
                key={paragraph}
                className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="hero-enter hero-enter-delayed relative z-10 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <HeroProfileCard />
        </div>

        <div className="hero-enter hero-enter-delayed relative z-10 min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:mt-6">
            <li
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-700 backdrop-blur-xl dark:text-emerald-200"
              title={profile.availability}>
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
              />
              <span aria-hidden="true">
                Available for Internships &amp; Roles
              </span>
              <span className="sr-only">{profile.availability}</span>
            </li>
            <li className={badgeStyles}>
              <GraduationCapIcon
                className="size-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              {profile.education.program}
            </li>
            <li className={badgeStyles}>
              <MapPinIcon
                className="size-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              {profile.location}
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <a
              href="#skills-projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-full px-5 shadow-[0_0_30px_-6px_var(--glow-strong)] hover:shadow-[0_0_42px_-8px_var(--glow-strong)] motion-safe:hover:-translate-y-0.5",
              )}>
              View my work
              <ArrowDownIcon className="size-4" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                secondaryButtonStyles,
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
                  secondaryButtonStyles,
                )}>
                Download CV
                <span className="sr-only"> (PDF)</span>
                <DownloadIcon className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-5xl px-6 sm:mt-20">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="glass-panel card-hover reveal-on-scroll rounded-2xl p-6 lg:col-span-3">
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
                        className="rounded-full border border-border/80 bg-card/50 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="glass-panel card-hover reveal-on-scroll rounded-2xl p-6">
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
                <span className="rounded-full border border-border/80 bg-secondary/80 px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                  {profile.education.period}
                </span>
                <span className="rounded-full border border-primary/25 bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                  {profile.education.status}
                </span>
              </div>
            </div>

            <div className="glass-panel card-hover reveal-on-scroll rounded-2xl p-6">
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
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--glow-strong)]"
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
