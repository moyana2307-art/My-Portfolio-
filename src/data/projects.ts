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
  stack: string[];
  /** Editorial grid span on large screens. */
  span: "full" | "half";
  links: {
    live?: string;
    repo?: string;
  };
  caseStudy: {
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
    slug: "farm-connect-zim",
    title: "Farm Connect Zim",
    category: "Full-Stack Web Development",
    year: "2025",
    summary:
      "An agricultural marketplace connecting Zimbabwean farmers directly with customers and restaurants.",
    stack: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express", "MySQL", "JWT", "bcrypt"],
    span: "full",
    links: {},
    caseStudy: {
      overview:
        "Farm Connect Zim is a Zimbabwe-focused marketplace that helps farmers list fresh produce and reach buyers beyond their immediate local market. It brings farmers, everyday customers, and restaurants onto one platform with role-based experiences for each group.",
      problem:
        "Small-scale farmers often depend on middlemen and informal networks to sell produce, which limits their reach and squeezes their margins. Buyers, especially restaurants sourcing in bulk, struggle to find reliable, consistent supply. Farm Connect Zim explores a single digital space where both sides can connect directly.",
      users:
        "Three primary groups: farmers listing and managing produce, individual customers browsing and ordering, and restaurants looking to source produce in larger quantities.",
      role: [
        "Product concept & scope definition",
        "Frontend development (Next.js + React)",
        "Backend API design with Node.js & Express",
        "MySQL database modelling",
        "Authentication with JWT & bcrypt",
      ],
      designApproach:
        "The interface is organised around the produce itself: clear listings, simple categories (vegetables, fruits, meat, eggs and more), and role-aware navigation so each user only sees what is relevant to them. Layouts were kept readable on lower-bandwidth mobile connections, where most users are likely to browse.",
      technicalApproach:
        "Built on Next.js and React with Tailwind CSS for the interface. A Node.js and Express API handles data operations against a MySQL database, with JWT-based authentication and bcrypt password hashing protecting user accounts and role-restricted routes.",
      features: [
        {
          title: "Role-based accounts",
          body: "Separate farmer, customer, and restaurant accounts with permissions scoped to each role.",
          status: "implemented",
        },
        {
          title: "Produce listings",
          body: "Farmers can list vegetables, fruits, meat, eggs and other produce with price and detail.",
          status: "implemented",
        },
        {
          title: "Product browsing",
          body: "Customers can browse and filter available produce across categories.",
          status: "implemented",
        },
        {
          title: "Authenticated API & database",
          body: "Express REST endpoints backed by MySQL, with JWT sessions and hashed passwords.",
          status: "implemented",
        },
        {
          title: "Ordering & checkout",
          body: "End-to-end ordering and payment handling for customers.",
          status: "planned",
        },
        {
          title: "Restaurant bulk purchasing",
          body: "Dedicated bulk-order tools and supplier relationships for restaurants.",
          status: "planned",
        },
      ],
      challenges:
        "The hardest part was designing a data model flexible enough to represent many produce types, units of measure, and seasonal availability while keeping the interface simple. Building and testing role-based access also forced me to think carefully about what each user type should and should not be able to do.",
      lessons:
        "I learned how to connect a React frontend to a real Express and MySQL backend, and how authentication and authorization differ in practice. It also reinforced that the product decisions (who can do what, and in which order) matter as much as the code.",
      statusSummary:
        "The core marketplace, accounts, listings, and authenticated API are implemented. Ordering, checkout, and restaurant bulk tools remain planned and are not yet live.",
    },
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
    links: {},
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
    links: {},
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
    slug: "topify",
    title: "Topify",
    category: "Mobile App Development / Product Design",
    year: "2025",
    summary:
      "A React Native mobile app concept focused on clear, trustworthy transaction flows.",
    stack: ["React Native", "Expo", "Product Design", "Figma"],
    span: "half",
    links: {},
    caseStudy: {
      overview:
        "Topify is a mobile application concept designed and prototyped with React Native. It centres on making transactions legible (what happened, whether it succeeded or failed, and what the numbers mean), wrapped in a clean, approachable mobile interface.",
      problem:
        "Financial and transaction apps often bury the information users actually need, leaving people unsure whether an action worked. Topify explores a mobile-first design where status, results, and statistics are immediately visible and easy to read.",
      users:
        "Everyday mobile users who want a fast, clear view of their transactions and activity without a learning curve.",
      role: [
        "Product & interface design",
        "Design system (colour & components)",
        "React Native screen development",
        "Prototyping & interaction design",
      ],
      designApproach:
        "The visual language uses primary blue and light-blue backgrounds with white cards for content, green for successful states, red for failed transactions, and orange for statistics and date highlights. Rounded components and a clear navigation pattern keep the app friendly and legible, with a centred logo on the splash and welcome screens.",
      technicalApproach:
        "Built with React Native and Expo, focusing on reusable, rounded components and a consistent colour system. The current focus is the interface layer and interaction design.",
      features: [
        {
          title: "Transaction visibility",
          body: "Clear success and failed states with colour-coded feedback for every transaction.",
          status: "implemented",
        },
        {
          title: "Statistics & highlights",
          body: "Orange-accented statistics and date highlights surface activity at a glance.",
          status: "implemented",
        },
        {
          title: "Design system",
          body: "Reusable rounded components, blue backgrounds, and white cards across screens.",
          status: "implemented",
        },
        {
          title: "Splash & welcome flow",
          body: "Branded entry screens with a centred logo.",
          status: "implemented",
        },
        {
          title: "Backend integration",
          body: "Live data, accounts, and real transaction processing.",
          status: "planned",
        },
      ],
      challenges:
        "Designing a colour system that communicates meaning (success, failure, information) without becoming noisy required discipline. Building reusable components that stay consistent across screens was both the challenge and the reward.",
      lessons:
        "This project deepened my product-design instincts: consistency, clear states, and mobile-first thinking. It also pushed my React Native skills forward through building real, reusable components.",
      statusSummary:
        "The interface, design system, and interaction flows are designed and prototyped. The app is not published and does not yet have backend integration.",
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
