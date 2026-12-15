import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

function previewUrl(url: string) {
  return `https://image.thum.io/get/width/1200/crop/750/noanimate/${url}`;
}

export default function ProjectCard({ project }: { project: Project }) {
  const isInProgress = project.status === "in-progress";
  const hasLiveLink = Boolean(project.links.live);
  const hasCaseStudy = Boolean(project.caseStudy);
  const preview = project.links.live ? previewUrl(project.links.live) : null;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
        project.span === "full" ? "md:col-span-2 lg:col-span-2" : "",
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt={`Preview of ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted via-background to-muted px-6">
            <div className="max-w-sm text-center">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {project.category}
              </p>
              <p className="mt-3 text-lg font-semibold tracking-tight text-foreground/80">
                {project.title}
              </p>
            </div>
          </div>
        )}

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {isInProgress ? (
            <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-background/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-amber-600 shadow-sm backdrop-blur-sm dark:text-amber-400">
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden />
              In Progress
            </span>
          ) : hasLiveLink ? (
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-background/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-emerald-600 shadow-sm backdrop-blur-sm dark:text-emerald-400">
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              Live
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {project.category}
        </p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          {hasLiveLink ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View Live Website
              <ArrowUpRight size={15} aria-hidden />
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
            <span className="text-sm text-muted-foreground">
              Details coming soon.
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
