import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Pride Panashe Moyana: web apps, mobile apps, business sites, brand and event work.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageTitle
        title="Projects"
        tagline="A lot of ideas, but some are still under construction!"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <PageNav />
    </>
  );
}
