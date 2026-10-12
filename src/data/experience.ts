export type ExperienceKind = "work" | "training" | "teaching";

export type ExperienceItem = {
  role: string;
  org: string;
  period?: string;
  location?: string;
  summary: string;
  tags: string[];
  kind: ExperienceKind;
  /** Technical, design and teaching roles are highlighted. */
  featured?: boolean;
};

/**
 * EDIT ME: timeline entries. Add exact dates as `period` only where known,
 * items without a `period` render without a date badge rather than guessing.
 */
export const experience: ExperienceItem[] = [
  {
    role: "Product Design & Software Development Trainee",
    org: "Uncommon.org",
    summary:
      "Structured training across product design, digital marketing, and software development, including React fundamentals and day-to-day Git and GitHub practice. This is where I started turning curiosity into a working process: design an idea, build it, version it, ship it.",
    tags: ["Product Design", "Digital Marketing", "React", "Git & GitHub"],
    kind: "training",
    featured: true,
  },
  {
    role: "Junior Coding Instructor",
    org: "Coding programme",
    summary:
      "Taught Scratch to young beginners, introducing them to computational thinking and the basics of building something that runs. Explaining ideas simply and clearly made me a better problem-solver and a more deliberate developer.",
    tags: ["Scratch", "Teaching", "Mentoring"],
    kind: "teaching",
    featured: true,
  },
  {
    role: "Press Operator",
    org: "Epress Computech",
    summary:
      "Operated printing and press equipment, working to tight deadlines with a strong focus on accuracy and consistency. Practical, hands-on work that reinforced attention to detail.",
    tags: ["Operations", "Attention to detail"],
    kind: "work",
  },
];
