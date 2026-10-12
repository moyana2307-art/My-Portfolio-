import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      title={project.category}
      className="group relative isolate flex w-full cursor-pointer flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm transition-all duration-300 hover:scale-105"
    >
      <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6">
        <div className="font-semibold leading-6">{project.title}</div>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>{project.summary}</p>
          <Link
            href={`/projects/${project.slug}`}
            className="text-muted-foreground"
          >
            Learn More...
            <span className="absolute inset-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}
