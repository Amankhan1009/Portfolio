import {
  ArrowUpRight,
  Box,
  Container,
  FileText,
  GitBranch,
} from "lucide-react";

import { siteConfig } from "@/config/site";

type Project = {
  name: string;
  description: string;
  tags: readonly string[];
  github?: string;
  demo?: string;
  docker?: string;
  paper?: string;
  models?: string;
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="text-foreground-subtle flex shrink-0 items-center gap-2.5">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.name} on GitHub`}
          title="GitHub"
          className="hover:text-foreground transition-colors"
        >
          <GitBranch size={17} strokeWidth={1.7} />
        </a>
      ) : null}
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.name} demo`}
          title="Live Demo"
          className="hover:text-foreground transition-colors"
        >
          <ArrowUpRight size={18} strokeWidth={1.7} />
        </a>
      ) : null}
      {project.paper ? (
        <a
          href={project.paper}
          target="_blank"
          rel="noreferrer"
          aria-label={`Read ${project.name} preprint on Zenodo`}
          title="Preprint (Zenodo)"
          className="hover:text-foreground transition-colors"
        >
          <FileText size={17} strokeWidth={1.7} />
        </a>
      ) : null}
      {project.models ? (
        <a
          href={project.models}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.name} models on Hugging Face`}
          title="LoRA Adapters (Hugging Face)"
          className="hover:text-foreground transition-colors"
        >
          <Box size={17} strokeWidth={1.7} />
        </a>
      ) : null}
      {project.docker ? (
        <a
          href={project.docker}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.name} Docker image`}
          title="Docker Hub"
          className="hover:text-foreground transition-colors"
        >
          <Container size={18} strokeWidth={1.7} />
        </a>
      ) : null}
    </div>
  );
}

/**
 * Projects section — two-tier showcase:
 * - Top 4 flagship projects rendered as full 2×2 cards.
 * - Remaining projects rendered as a compact, scannable hairline list.
 */
export function Projects() {
  const projects = siteConfig.projects as readonly Project[];
  const featured = projects.slice(0, 4);
  const more = projects.slice(4);

  return (
    <section
      id="projects"
      className="border-border scroll-mt-16 border-t px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-h2 mt-2 font-semibold tracking-tight">Projects</h2>
        <p className="text-foreground-muted mt-4 max-w-2xl text-lg leading-relaxed">
          Selected AI systems, evaluation platforms, research studies, and
          production infrastructure — focused on reliable, testable software.
        </p>

        {/* Tier 1: Featured Flagship Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {featured.map((project, index) => (
            <article
              key={project.name}
              className="border-border bg-card hover:border-border-hover hover:bg-card-hover flex h-full flex-col rounded-lg border p-6 transition-colors"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-foreground-subtle font-mono text-[11px] tracking-wider uppercase">
                  Featured · 0{index + 1}
                </span>
                <ProjectLinks project={project} />
              </div>

              <h3 className="text-h3 mt-3 font-semibold tracking-tight">
                {project.name}
              </h3>

              <p className="text-foreground-muted mt-3 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-border text-foreground-subtle rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: Compact Project Registry */}
        {more.length > 0 && (
          <div className="mt-14">
            <h3 className="text-foreground-subtle font-mono text-xs tracking-wider uppercase">
              More Selected Work
            </h3>
            <ul className="border-border mt-4 divide-y border-y">
              {more.map((project) => (
                <li
                  key={project.name}
                  className="hover:bg-card/60 -mx-3 flex flex-col gap-3 px-3 py-5 transition-colors sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="text-foreground text-base font-semibold tracking-tight">
                        {project.name}
                      </h4>
                    </div>
                    <p className="text-foreground-muted mt-1.5 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag}
                          className="text-foreground-subtle font-mono text-[11px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="sm:pt-0.5">
                    <ProjectLinks project={project} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
