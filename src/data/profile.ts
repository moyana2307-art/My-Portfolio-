export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

/**
 * Central profile configuration.
 *
 * EDIT ME: replace the placeholder email, LinkedIn and GitHub values below
 * with your real details before sharing the site. Anything left as an empty
 * string is automatically hidden across the UI (for example `whatsapp`),
 * so there are never any dead links.
 */
export const profile = {
  name: "Pride Panashe Moyana",
  firstName: "Pride",
  shortName: "Pride Moyana",
  /** Shown in the header wordmark. */
  domain: "pridemoyana.dev",
  initials: "PM",
  role: "Software Developer",
  secondaryRole: "Product Designer",
  location: "Victoria Falls, Zimbabwe",
  timezone: "CAT (UTC+2)",

  /** Shown directly under the name on the Introduction page. */
  tagline: "A coder by day, problem-solver by night!",

  /** Intro paragraph on the Introduction page. */
  intro:
    "I'm Pride, a software developer and product designer based in Victoria Falls, Zimbabwe. I build websites, web applications, and digital products, pairing thoughtful design with practical engineering to solve real problems.",

  /** Longer bio paragraphs used on the About Me page. */
  bio: [
    "I work across the full product: understanding the problem, shaping the experience, and building the thing so it actually ships. My background in product design and software development means I care as much about how an interface feels as I do about whether the code underneath is sound.",
    "Most of my work so far has been with Next.js, React, Node.js and MySQL on the web, and React Native for mobile. I also spend time in Figma designing systems, flows and interfaces, and I've taken on brand and event work where product thinking applies.",
    "I'm currently open to freelance projects and junior software development roles, and I'm always learning something new.",
  ],

  /** Toggle this to hide the whole availability indicator. */
  availability: {
    enabled: true,
    label: "Available for freelance projects & junior developer roles",
  },

  // Optional: drop a photo into /public and set this, e.g. "/pride.jpg".
  photoUrl: "",

  // Optional: drop an audio file into /public and set this (e.g. "/ambient.mp3")
  // to show a working music toggle in the header. Left empty, no button renders.
  musicUrl: "",

  // ---- Contact ----
  email: "moyana2307@gmail.com",
  /** Display phone number; `tel:` and WhatsApp links are derived from this. */
  phone: "+263 777 452 902",
  // Digits only (with country code) for the WhatsApp link.
  whatsapp: "263777452902",
  cvUrl: "", // e.g. "/pride-moyana-cv.pdf" once you add the file to /public

  socials: <SocialLink[]>[
    {
      label: "GitHub",
      href: "https://github.com/moyana2307-art",
      handle: "@moyana2307-art",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pride-moyana-5611143ab/",
      handle: "in/pride-moyana-5611143ab",
    },
  ],

  // Used for canonical URLs / Open Graph once your domain is live.
  siteUrl: "https://pridemoyana.dev",
};

export type Profile = typeof profile;

export function socialByLabel(label: string): SocialLink | undefined {
  return profile.socials.find((social) => social.label === label);
}
