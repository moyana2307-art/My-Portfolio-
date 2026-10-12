export type EducationItem = {
  program: string;
  provider: string;
  period?: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  /**
   * Marks an entry as an editable placeholder so it is never mistaken for a
   * real qualification. Rendered with a visible "Placeholder" badge.
   */
  placeholder?: boolean;
};

export type Certification = {
  title: string;
  provider: string;
  date?: string;
};

export type CertificationGroup = {
  category: string;
  items: Certification[];
};

/**
 * Formal education and training. Add new qualifications here.
 */
export const education: EducationItem[] = [
  {
    program: "Ordinary Level Education",
    provider: "Zimbabwe",
    highlights: ["8 Ordinary Level subject passes"],
  },
  {
    program: "Product Design & Software Development Training",
    provider: "Uncommon.org",
    summary:
      "Hands-on training covering the path from idea to shipped product: interface and product design, digital marketing fundamentals, and software development with React, Git, and GitHub.",
    highlights: [
      "Product & UI/UX design fundamentals",
      "Digital marketing essentials",
      "React and modern JavaScript",
      "Git and GitHub version control",
    ],
  },
];

/**
 * Certifications and short courses, grouped by focus area.
 */
export const certifications: CertificationGroup[] = [
  {
    category: "Product Design & UX/UI",
    items: [
      { title: "Product Designer", provider: "Uxcel", date: "April 2026" },
      {
        title: "Design Thinking for Product Teams",
        provider: "Uxcel",
        date: "March 2026",
      },
      {
        title: "UX Design Foundations",
        provider: "Uxcel",
        date: "March 2026",
      },
      {
        title: "Core UI Components",
        provider: "Uxcel",
        date: "March 2026",
      },
      {
        title: "Information Architecture",
        provider: "Uxcel",
        date: "March 2026",
      },
      { title: "Wireframing", provider: "Uxcel", date: "March 2026" },
    ],
  },
  {
    category: "Software Development & Programming",
    items: [
      {
        title: "Introduction to Software Engineering",
        provider: "IBM via Coursera",
        date: "September 2026",
      },
      {
        title: "Crash Course on Python",
        provider: "Google via Coursera",
        date: "July 2026",
      },
      {
        title: "Python Certification",
        provider: "freeCodeCamp",
      },
    ],
  },
];

export const certificationCount = certifications.reduce(
  (total, group) => total + group.items.length,
  0,
);
