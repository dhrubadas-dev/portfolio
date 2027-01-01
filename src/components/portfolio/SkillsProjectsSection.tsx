import { GitHubIcon } from "@/components/portfolio/BrandIcons";
import SectionHeading from "@/components/portfolio/SectionHeading";
import { projects, skillGroups } from "@/data/portfolio";
import { ArrowUpRightIcon, FolderGit2Icon } from "lucide-react";

const SkillsProjectsSection = () => {
  return (
    <section
      id="skills-projects"
      aria-labelledby="skills-projects-heading"
      className="border-t py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          id="skills-projects-heading"
          index="02 / What I Do"
          title="Skills & Projects"
          description="The tools I work with and a few things I have built with them."
        />

        <div className="mt-12">
          <h3 className="font-heading text-lg font-semibold tracking-tight">
            Skills
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="glass-panel card-hover reveal-on-scroll rounded-2xl p-5">
                <h4 className="text-sm font-semibold text-foreground">
                  {group.title}
                </h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="font-heading text-lg font-semibold tracking-tight">
            Projects
          </h3>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="glass-panel card-hover reveal-on-scroll group flex flex-col rounded-2xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-accent text-accent-foreground shadow-[0_0_24px_-12px_var(--glow-strong)]">
                    <FolderGit2Icon
                      className="size-5"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="flex items-center gap-1">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code (opens in new tab)`}
                        title="Source code"
                        className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                        <GitHubIcon className="size-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live site (opens in new tab)`}
                        title="Live site"
                        className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                        <ArrowUpRightIcon
                          className="size-4"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>

                <h4 className="mt-4 font-heading text-lg font-semibold tracking-tight">
                  {project.title}
                </h4>
                <p className="mt-2 flex-1 text-sm/6 text-pretty text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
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
      </div>
    </section>
  );
};

export default SkillsProjectsSection;
