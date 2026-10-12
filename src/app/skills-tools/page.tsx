import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills & Tools",
  description:
    "The technologies, tools and design skills Pride Panashe Moyana works with across frontend, backend, mobile and product design.",
};

const allSkills = skillGroups.flatMap((group) => group.skills);

export default function SkillsToolsPage() {
  return (
    <>
      <PageTitle
        title="Skills & Tools"
        tagline="Learned by coding all night and debugging all day!"
      />

      <p className="mb-8 leading-relaxed text-muted-foreground">
        As a software developer and product designer, I build web applications
        and interfaces with modern tools like Next.js, React and Tailwind CSS,
        and design the experiences behind them in Figma. I&apos;m also growing
        my backend and mobile skills so I can carry a product from idea all the
        way to something real and usable.
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
        {allSkills.map((skill) => (
          <div
            key={skill.name}
            title={skill.note}
            className="flex items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm text-card-foreground"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span className="truncate">{skill.name}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Hover a skill to see how confident I am with it. Proficiency notes are
        kept honest.
      </p>

      <PageNav />
    </>
  );
}
