export type FeatureStatus = "implemented" | "in-progress" | "planned";

export type ProjectFeature = {
  title: string;
  body: string;
  status: FeatureStatus;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  summary: string;
  /** Technologies/tools used. Leave empty when not confirmed. */
  stack: string[];
  /** Editorial grid span on large screens. */
  span: "full" | "half";
  /** Project delivery status shown on cards. */
  status?: "live" | "in-progress";
  links: {
    live?: string;
    repo?: string;
  };
  /** Optional preview image shown on the project details page. */
  previewImage?: {
    src: string;
    alt: string;
  };
  caseStudy?: {
    overview: string;
    problem: string;
    users: string;
    role: string[];
    designApproach: string;
    technicalApproach: string;
    features: ProjectFeature[];
    challenges: string;
    lessons: string;
    statusSummary: string;
  };
};

/**
 * EDIT ME: this array drives the work grid and the individual case-study pages.
 * Add a new object here (and nothing else) to publish a new project.
 * Leave `links` empty when a URL is not verified, and the buttons hide themselves.
 */
export const projects: Project[] = [
  {
    slug: "saul-website",
    title: "SAUL Website",
    category: "Entertainment & Lifestyle Website",
    year: "2026",
    summary:
      "A live entertainment and lifestyle website for SAUL, presenting the brand with a modern online presence.",
    stack: [],
    span: "half",
    status: "live",
    links: {
      live: "https://saul-five.vercel.app/",
    },
  },
  {
    slug: "innards-tours",
    title: "Innards Tours Website",
    category: "Tourism & Travel Website",
    year: "2026",
    summary:
      "A live tourism and travel website for Innards Tours, giving the business a clear digital presence for travellers.",
    stack: [],
    span: "half",
    status: "live",
    links: {
      live: "https://innards-tours.vercel.app/",
    },
  },
  {
    slug: "africa-rising-safaris",
    title: "Africa Rising Safaris Website",
    category: "Safari & Tourism Website",
    year: "2026",
    summary:
      "A live safari and tourism website for Africa Rising Safaris, showcasing the brand online.",
    stack: [],
    span: "half",
    status: "live",
    links: {
      live: "https://africa-rising-zw.vercel.app/",
    },
  },
  {
    slug: "wild-africa-travel",
    title: "Wild Africa Travel",
    category: "Travel & Tourism Website",
    year: "2026",
    summary:
      "A live travel and tourism website for Wild Africa Travel, built to present the business to travellers online.",
    stack: [],
    span: "half",
    status: "live",
    links: {
      live: "https://wild-africa-travel-tau.vercel.app/",
    },
  },
  {
    slug: "epress-computech-attendance-app",
    title: "Epress Computech Attendance App",
    category: "Business Software / Attendance Management",
    summary:
      "A digital attendance management application designed to help businesses manage employee attendance and streamline workforce tracking.",
    stack: [],
    span: "half",
    status: "live",
    links: {
      live: "https://epress-attendance.vercel.app",
    },
    previewImage: {
      src: "/previews/epress-attendance-dashboard.svg",
      alt: "Attendance dashboard preview for the Epress Computech Attendance App",
    },
  },
  {
    slug: "zambezi-exchange-system",
    title: "Zambezi Exchange System",
    category: "Full-Stack Development / B2B Tourism Marketplace",
    year: "2026",
    summary:
      "A tourism marketplace connecting hotels, travel agents and activity operators. Features include capacity trading, verified business directories, partner referrals and booking management.",
    stack: [],
    span: "full",
    status: "in-progress",
    links: {},
  },
  {
    slug: "apple-lounge",
    title: "Apple Lounge",
    category: "E-commerce / Full-Stack",
    year: "2025",
    summary:
      "A premium electronics retail experience for browsing smartphones and accessories.",
    stack: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express", "MySQL"],
    span: "half",
    status: "live",
    links: {
      live: "https://apple-loungezw.vercel.app/",
    },
    caseStudy: {
      overview:
        "Apple Lounge is a retail website concept for a premium electronics store focused on smartphones and accessories. The goal was an elegant, high-end browsing experience that makes products feel as considered as the devices themselves.",
      problem:
        "Electronics retail online is often cluttered and transactional. For a store selling premium devices, the browsing experience needs to feel trustworthy and refined, giving customers confidence in what they are looking at before any purchase decision.",
      users:
        "Shoppers researching phones and accessories on both mobile and desktop, who expect clear product information, pricing, and a polished, dependable interface.",
      role: [
        "Product concept & visual direction",
        "Frontend development (Next.js + React)",
        "Backend API with Node.js & Express",
        "MySQL product data modelling",
        "Responsive interface design",
      ],
      designApproach:
        "A restrained, premium aesthetic: generous spacing, strong product imagery and typography, and a clear catalogue structure that separates smartphones from accessories. Layouts adapt cleanly from wide desktop grids to single-column mobile browsing.",
      technicalApproach:
        "Next.js and React power the storefront, styled with Tailwind CSS. A Node.js and Express API serves product and pricing data from a MySQL database, with the frontend built to handle responsive, data-driven catalogue views.",
      features: [
        {
          title: "Product catalogue",
          body: "Structured browsing of smartphones and accessories with clear categorisation.",
          status: "implemented",
        },
        {
          title: "Product details & pricing",
          body: "Individual product pages presenting specifications and pricing.",
          status: "implemented",
        },
        {
          title: "Responsive storefront",
          body: "Optimised layouts for mobile and desktop shopping.",
          status: "implemented",
        },
        {
          title: "Backend & database",
          body: "Express API serving product data from MySQL.",
          status: "implemented",
        },
        {
          title: "Cart & checkout",
          body: "Shopping cart, payment processing, and order fulfilment.",
          status: "planned",
        },
      ],
      challenges:
        "Making a catalogue feel premium while staying fast and responsive required careful restraint, resisting clutter and letting products lead. Structuring product data so it could scale beyond a handful of items was an important early decision.",
      lessons:
        "I strengthened my understanding of data-driven UI in Next.js and how backend and frontend responsibilities are divided in a storefront. I also learned to treat visual hierarchy as a functional requirement, not decoration.",
      statusSummary:
        "The storefront, catalogue, product details, and supporting API are implemented. Payments, cart, and order fulfilment are not part of the current build.",
    },
  },
  {
    slug: "family-travel-tours",
    title: "Family Travel & Tours",
    category: "Business Website / Tourism / SEO",
    year: "2025",
    summary:
      "A live tourism website for a Victoria Falls travel business, designed to turn discovery into enquiries.",
    stack: ["Web Design", "SEO", "Google Search Console", "Domain & Deployment"],
    span: "half",
    status: "live",
    links: {
      live: "https://www.familytravelstours.com/",
    },
    caseStudy: {
      overview:
        "Family Travel & Tours is a professional website for a Victoria Falls-based travel business. It presents the company's tourism services and experiences clearly, gives visitors an easy way to get in touch, and establishes a credible digital presence for the brand.",
      problem:
        "A tourism business without a strong web presence is invisible to the travellers who plan trips online before they ever arrive. The challenge was to build a site that communicates trust, showcases the destination's natural beauty, and can actually be found through search.",
      users:
        "International and regional travellers researching Victoria Falls activities, as well as the business itself, which needed a manageable, professional web presence it could maintain.",
      role: [
        "Website design & development",
        "Responsive layout implementation",
        "Content structure & presentation",
        "Technical SEO setup",
        "Google Search Console configuration & indexing",
        "Domain & deployment configuration",
      ],
      designApproach:
        "The design leans into the destination: warm, natural tones, spacious travel-inspired layouts, and imagery that conveys adventure and African natural beauty. Content is structured around what a visitor actually wants to know: services, experiences, and how to make contact.",
      technicalApproach:
        "A responsive, content-led build with a clean heading hierarchy and descriptive metadata. Technical SEO work included a sitemap, search-friendly content structure, and Google Search Console setup to get the site indexed. The domain and hosting were configured and the site deployed.",
      features: [
        {
          title: "Tourism content presentation",
          body: "Services and experiences presented in a clear, scannable structure for visitors.",
          status: "implemented",
        },
        {
          title: "Responsive design",
          body: "Comfortable, readable layouts across phones, tablets, and desktops.",
          status: "implemented",
        },
        {
          title: "Technical SEO & indexing",
          body: "Sitemap, structured content, and Search Console setup so the site can be crawled and indexed.",
          status: "implemented",
        },
        {
          title: "Domain & deployment",
          body: "Domain configuration and a live deployment.",
          status: "implemented",
        },
        {
          title: "Enquiry management",
          body: "Structured, trackable booking enquiries beyond a simple contact form.",
          status: "planned",
        },
      ],
      challenges:
        "Balancing a rich, image-led travel aesthetic with fast loading and good search visibility took iteration. Getting a new domain properly indexed meant paying attention to the less glamorous details: meta tags, sitemaps, and Search Console.",
      lessons:
        "This project connected the design work to the business outcome. I learned that SEO and performance are part of the design, and that a website only creates value once it is discoverable and easy to act on.",
      statusSummary:
        "The website is built and deployed with SEO and indexing configured. No performance or ranking results are claimed here; those depend on the live domain and ongoing work.",
    },
  },
  {
    slug: "oak-partner-gathering",
    title: "OAK Partner Gathering",
    category: "Event Technology / Full-Stack Product",
    year: "2025–2026",
    summary:
      "A digital event platform concept for a multi-day partner gathering in Harare.",
    stack: ["Figma", "Supabase", "Vercel", "Product Design"],
    span: "half",
    links: {},
    caseStudy: {
      overview:
        "The OAK Partner Gathering platform is a digital tool for the OAK Zimbabwe Foundation Partner Gathering, an event planned for 9–11 November 2026 at Cresta Lodge in Msasa, Harare, with approximately 110 expected attendees. It is designed to handle registration, attendee management, and the day-to-day operations of the event.",
      problem:
        "Running a multi-day event with around a hundred partners involves a lot of moving parts: registering attendees, checking people in each morning, tracking who is on site, and keeping the programme and partner directory accessible. Managing that on paper invites errors and lost time.",
      users:
        "Event organisers and staff running check-in and logistics, the partner organisations attending, and guests who need clear information about the programme and venue.",
      role: [
        "Product workflow design",
        "Interface & UX design in Figma",
        "Data modelling with Supabase",
        "Front-end implementation",
        "Deployment planning with Vercel",
      ],
      designApproach:
        "The interface is designed around event operations: a focused check-in flow that staff can use quickly at the door, an at-a-glance view of attendance, and a clean programme and partner directory for attendees. The goal is to reduce friction on the day, when speed and reliability matter most.",
      technicalApproach:
        "Planned on Supabase for authentication and a relational database, with the frontend deployed on Vercel. QR codes are the intended mechanism for fast daily check-in and live headcount tracking, feeding a real-time attendance view.",
      features: [
        {
          title: "Registration & attendee management",
          body: "Collect and manage attendee details across all three days.",
          status: "in-progress",
        },
        {
          title: "QR-based daily check-in",
          body: "Scan attendees in quickly to keep queues short at the venue.",
          status: "planned",
        },
        {
          title: "Live attendee headcount",
          body: "A real-time view of who has checked in for the day.",
          status: "planned",
        },
        {
          title: "Event programme",
          body: "The full agenda presented clearly for attendees.",
          status: "in-progress",
        },
        {
          title: "Partner directory",
          body: "A browsable directory of participating partner organisations.",
          status: "in-progress",
        },
      ],
      challenges:
        "Designing for a live, high-pressure environment meant prioritising the check-in flow above everything else. Modelling the data so that a single check-in could reliably update the headcount in real time, without double counting, was a key problem to reason through.",
      lessons:
        "This project is teaching me to design for operations and edge cases, not just screens: what happens when a QR code fails, or two people are checked in at once. It is a good example of product thinking applied to a very concrete, real event.",
      statusSummary:
        "The product workflow and interface design are underway in Figma, with the data model planned in Supabase. The event is scheduled for 9–11 November 2026; check-in and headcount features are planned and not yet live.",
    },
  },
  {
    slug: "static",
    title: "Static",
    category: "Brand Identity / Creative Direction",
    year: "2025",
    summary:
      "A Gen Z streetwear brand concept built on a bold, understated black-and-white identity.",
    stack: ["Brand Identity", "Typography", "Graphic Design", "Art Direction"],
    span: "full",
    links: {},
    caseStudy: {
      overview:
        "Static is a clothing brand concept for a Gen Z streetwear label with a bold, understated, contemporary identity. It covers logo and typography, an apparel range, graphic placement, and the visual language the brand would launch with on social media.",
      problem:
        "Streetwear lives or dies on identity. The challenge was to build a brand that feels confident and current without shouting: distinctive enough to be recognisable, minimal enough to remain timeless across a range of products.",
      users:
        "A Gen Z streetwear audience who respond to restrained, confident branding and strong product photography over loud graphics.",
      role: [
        "Brand direction & positioning",
        "Logo & typographic system",
        "Apparel range concepts",
        "Graphic placement & layout",
        "Social launch concepts",
      ],
      designApproach:
        "The identity is built on black and white apparel with minimal but distinctive typography and strong graphic placement. Product mockups (t-shirts, cropped tees, hoodies, and caps) are presented in an editorial layout where the clothing and the type carry equal weight.",
      technicalApproach:
        "A design-led project rather than a software one. Typography, grid, and layout systems were developed to stay consistent across apparel, packaging, and social formats.",
      features: [
        {
          title: "Logo & typographic identity",
          body: "A minimal, distinctive wordmark and type system.",
          status: "implemented",
        },
        {
          title: "Apparel range concepts",
          body: "T-shirts, cropped tees, hoodies, and caps across a black-and-white palette.",
          status: "implemented",
        },
        {
          title: "Graphic placement system",
          body: "Consistent rules for where and how graphics appear on garments.",
          status: "implemented",
        },
        {
          title: "Social launch concepts",
          body: "Brand graphics and social content direction for launch.",
          status: "in-progress",
        },
      ],
      challenges:
        "Restraint is difficult. With only black, white, and type to work with, every decision is visible, so the spacing, proportion, and placement had to be precise.",
      lessons:
        "This project strengthened how I think about brand and visual communication beyond code. It is a reminder that product identity is design work too, and that the same care applies whether the output is an interface or a garment.",
      statusSummary:
        "The brand direction, identity, and apparel concepts are developed as a design concept. This is not a trading brand and no products are for sale.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
