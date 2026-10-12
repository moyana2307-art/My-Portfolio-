import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { sections } from "@/data/navigation";
import { buttonVariants } from "@/lib/button";

export default function NotFound() {
  const suggestions = projects.slice(0, 3);

  return (
    <div className="max-w-2xl">
      <p className="text-sm text-muted-foreground">404 · Not found</p>
      <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tighter sm:text-3xl md:text-4xl lg:leading-[1.1]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        The link may be broken or the page may have moved. Head back to the
        introduction, or jump straight into a project.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/" className={buttonVariants({ variant: "default" })}>
          Back to Introduction
        </Link>
        <Link
          href="/projects"
          className={buttonVariants({ variant: "outline" })}
        >
          Browse projects
        </Link>
      </div>

      <div className="mt-12">
        <p className="text-sm font-medium">Jump to a section</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-md border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {section.title}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <p className="text-sm font-medium">Or open a project</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {suggestions.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 transition-colors hover:border-muted-foreground/40"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {project.title}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {project.category}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
