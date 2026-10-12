export type NavItem = {
  title: string;
  href: string;
  /** Opens in a new tab when true. */
  external?: boolean;
};

/**
 * The section order drives the left-hand sidebar and the previous/next page
 * navigation at the bottom of every page. Reordering this array reorders the
 * whole site consistently.
 */
export const sections: NavItem[] = [
  { title: "Introduction", href: "/" },
  { title: "About Me", href: "/about" },
  { title: "Projects", href: "/projects" },
  { title: "Skills & Tools", href: "/skills-tools" },
  { title: "Experience", href: "/experience" },
  { title: "Education", href: "/education" },
  { title: "Contact", href: "/contact" },
  { title: "Stats", href: "/stats" },
];

/** Returns true when the given pathname belongs to a section. */
export function isActiveSection(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function sectionIndex(pathname: string): number {
  return sections.findIndex((section) =>
    isActiveSection(section.href, pathname),
  );
}
