import { projects } from "./projects";
import { skillGroups } from "./skills";
import { certificationCount, education } from "./education";

/**
 * Optional: set your GitHub username to enable a link to your profile from the
 * Stats page. Leave it empty and the link is hidden rather than left dead.
 * No statistics are invented. The numbers below are derived from the
 * site's own content so they are always accurate.
 */
export const githubUsername = "moyana2307-art";

const skillCount = skillGroups.reduce(
  (total, group) => total + group.skills.length,
  0,
);

const uniqueTechnologies = new Set(
  projects.flatMap((project) => project.stack),
);

export type Stat = {
  label: string;
  value: string;
  hint: string;
};

export const stats: Stat[] = [
  {
    label: "Projects showcased",
    value: String(projects.length),
    hint: "Across web, mobile, brand and event work",
  },
  {
    label: "Technologies in projects",
    value: String(uniqueTechnologies.size),
    hint: "Distinct tools and technologies used across the work",
  },
  {
    label: "Skills & tools listed",
    value: String(skillCount),
    hint: `Across ${skillGroups.length} skill areas`,
  },
  {
    label: "Certifications",
    value: String(certificationCount),
    hint: "Across product design and software development",
  },
  {
    label: "Education & training",
    value: String(education.length),
    hint: "Qualifications and programmes completed",
  },
];

export const statsNote =
  "Every number on this page is derived directly from the content of this site, with no estimates or invented figures.";
