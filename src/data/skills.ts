export type Proficiency = "Comfortable" | "Working knowledge" | "Currently learning";

export type Skill = {
  name: string;
  note?: Proficiency;
};

export type SkillGroup = {
  title: string;
  blurb: string;
  skills: Skill[];
};

/**
 * EDIT ME: technologies and tools used or currently being learned.
 * Proficiency notes are intentionally modest and honest.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    blurb: "Building interfaces for the web.",
    skills: [
      { name: "HTML", note: "Comfortable" },
      { name: "CSS", note: "Comfortable" },
      { name: "JavaScript", note: "Comfortable" },
      { name: "React", note: "Working knowledge" },
      { name: "Next.js", note: "Working knowledge" },
      { name: "Tailwind CSS", note: "Working knowledge" },
    ],
  },
  {
    title: "Backend",
    blurb: "APIs, data, and authentication.",
    skills: [
      { name: "Node.js", note: "Working knowledge" },
      { name: "Express.js", note: "Working knowledge" },
      { name: "REST APIs", note: "Working knowledge" },
      { name: "MySQL", note: "Working knowledge" },
      { name: "Supabase", note: "Currently learning" },
      { name: "Authentication fundamentals", note: "Working knowledge" },
    ],
  },
  {
    title: "Mobile",
    blurb: "Mobile-first product interfaces.",
    skills: [
      { name: "React Native", note: "Currently learning" },
      { name: "Expo", note: "Currently learning" },
    ],
  },
  {
    title: "Design",
    blurb: "From idea to polished interface.",
    skills: [
      { name: "Figma", note: "Working knowledge" },
      { name: "UI/UX design", note: "Working knowledge" },
      { name: "Wireframing", note: "Comfortable" },
      { name: "Prototyping", note: "Working knowledge" },
      { name: "Responsive design", note: "Comfortable" },
      { name: "Visual design", note: "Working knowledge" },
      { name: "Brand identity concepts", note: "Working knowledge" },
    ],
  },
  {
    title: "Tools & Workflow",
    blurb: "How the work gets shipped.",
    skills: [
      { name: "Git", note: "Working knowledge" },
      { name: "GitHub", note: "Working knowledge" },
      { name: "VS Code", note: "Comfortable" },
      { name: "Vercel", note: "Working knowledge" },
      { name: "Thunder Client", note: "Working knowledge" },
    ],
  },
];
