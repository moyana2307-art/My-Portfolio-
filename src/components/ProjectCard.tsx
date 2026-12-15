import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

export default function ProjectCard({ project }: { project: Project }) {
  const isInProgress = project.status === "in-progress";
  const hasLiveLink = Boolean(project.links.live);
  const hasCaseStudy = Boolean(project.caseStudy);

  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-muted-foreground/30 hover:shadow-md",
        project.span === "full" ? "md:col-span-2 lg:col-span-2" : "",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {project.category}
        </p>
        {isInProgress ? (
          <span className="inline-flex shrink-0 items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden />
            In Progress
          </span>
        ) : hasLiveLink ? (
          <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            Live
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
        {project.title}
      </h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {project.summary}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        {hasLiveLink ? (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View Live Website
            <ArrowUpRight
              size={15}
              aria-hidden
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        ) : null}

        {hasCaseStudy ? (
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            View Case Study
          </Link>
        ) : null}

        {!hasLiveLink && !hasCaseStudy ? (
          <span className="text-sm text-muted-foreground">Details coming soon.</span>
        ) : null}
      </div>
    </article>
  );
}
