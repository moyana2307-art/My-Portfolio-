import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Pride Panashe Moyana: websites, web apps, and digital products across travel, commerce, and brand work.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageTitle
        title="Projects"
        tagline="Selected work across websites, products, and brand experiences."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <PageNav />
    </>
  );
}
