export type Track = "Programming" | "Graphics";
export type MetalPreset = "chromatic" | "silver" | "gold";

export interface HeroStackImage {
  id: string;
  index: string;
  label: string;
  /** Drop your 3 images in /public/images/ and set e.g. '/images/hero-1.jpg' */
  imageSrc: string;
  alt: string;
  accentGradient: [string, string];
}

export interface DisciplineItem {
  id: string;
  index: string;
  title: string;
  track: Track | "Hybrid";
  summary: string;
  exampleWork: string;
  categories: string[];
  accentHue: string;
}

export interface StackItem {
  id: string;
  name: string;
  category: "Backend" | "Language" | "Frontend" | "Design" | "Infra" | "AI";
  proficiency: "Specialty" | "Fluent" | "Core";
  logoKey: string;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface ApiEndpoint {
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  summary: string;
}

export interface ModuleNode {
  name: string;
  role: string;
  connectsTo: string[];
}

export interface DeliverableFrame {
  id: string;
  caption: string;
  kind: "Logo" | "Identity Sheet" | "Poster" | "Mockup" | "Brand Guidelines";
  imageSrc?: string; // Drop exported Behance files in /public/behance/
  placeholderNote: string;
  aspect: "16/10" | "4/3" | "4/5";
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  track: Track;
  year: string;
  hook: string;
  shortDescription: string;
  tags: string[];
  tools: string[];
  accentGradient: [string, string];
  coverImage?: string; // Optional path under /public/behance/
  rightsStatus: "Verified" | "[CONFIRM RIGHTS]" | "[PLACEHOLDER]";
  externalUrl?: string;
  externalLinks?: { label: string; url: string }[];
  repoUrl?: string;
  liveUrl?: string;
  // Graphics Case Study (ND1 Template)
  graphics?: {
    brief: string;
    concept: string;
    process: string;
    outcome: string;
    palette: PaletteSwatch[];
    typeSpecimen: {
      displayFont: string;
      bodyFont: string;
      sampleLine: string;
      note: string;
    };
    deliverables: DeliverableFrame[];
    credits: string[];
  };
  // Programming Case Study
  programming?: {
    problem: string;
    architecture: string;
    outcome: string;
    codeSnippet: {
      filename: string;
      language: string;
      code: string;
    };
    moduleGraph: ModuleNode[];
    endpoints: ApiEndpoint[];
  };
}

export interface TimelineEntry {
  id: string;
  dateTime: string; // ISO YYYY-MM for <time datetime="">
  displayDate: string;
  title: string;
  organization: string;
  location: string;
  track: Track | "Education" | "Hybrid";
  summary: string;
  highlights: string[];
  inProgress?: boolean;
  isPlaceholder?: boolean;
}

export const SITE_CONFIG = {
  metalPreset: "chromatic" as MetalPreset,
  wordmark: "Autridge",
  wordmarkSuffix: "Morris",
  fullName: "Autridge B. Morris",
  roleLine: "Backend Engineer & Graphic Designer",
  tagline:
    "A backend engineer who designs, and a graphic designer who engineers.",
  heroSubcopy:
    "I build reliable backends and thoughtful brand identities, bringing structure to systems and clarity to visuals.",
  availability: {
    badge: "Available for work",
    nowLabel: "Now",
    statusTitle: "Open for Q1–Q2 engagements",
    statusDetail:
      "Backend architecture, full-stack builds, and brand identity systems.",
    location: "Kigali, Rwanda · Remote worldwide",
  },
  contact: {
    email: "talktoautridge@gmail.com",
    formSubmitToken: "bc5d92ec52096a62a09861abac235dd2",
    behance: "https://www.behance.net/autridgemorris",
    linkedin: "https://linkedin.com/in/autridge-morris-75b99125b",
  },
  copyrightYear: "2026",
};

export const HERO_STACK_IMAGES: HeroStackImage[] = [
  {
    id: "hero-01",
    index: "01",
    label: "PORTRAIT // 01",
    imageSrc: "/images/hero-1.jpeg",
    alt: "Autridge B. Morris — portrait frame 01",
    accentGradient: ["#23488a", "#162442"],
  },
  {
    id: "hero-02",
    index: "02",
    label: "STUDIO // 02",
    imageSrc: "/images/hero-2.jpeg",
    alt: "Autridge B. Morris — creative work frame 02",
    accentGradient: ["#583082", "#1f1c3d"],
  },
  {
    id: "hero-03",
    index: "03",
    label: "SYSTEMS // 03",
    imageSrc: "/images/hero-3.jpeg",
    alt: "Autridge B. Morris — engineering frame 03",
    accentGradient: ["#145d66", "#112536"],
  },
];

export const HOW_I_WORK = [
  {
    index: "01",
    title: "Design informs API ergonomics",
    body: "Typography taught me hierarchy and naming discipline. Endpoints, DTOs, and error payloads follow the same rule: no ambiguity on first scan.",
  },
  {
    index: "02",
    title: "Backend rigor shapes UI systems",
    body: "Strong typing, clean module boundaries, and predictable state machines carry straight from NestJS and Java into tokens and React components.",
  },
  {
    index: "03",
    title: "One person across the handoff",
    body: "No translation loss between brand deck, Figma spec, frontend bundle, and production API. Visual intent survives deployment.",
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "frontend-eng",
    index: "(01)",
    title: "Frontend Engineering",
    track: "Programming",
    summary:
      "React and TypeScript interfaces that connect service discovery, multi-step booking, pricing, and customer workflows.",
    exampleWork:
      "Politely Handled Booking · EMW Cleaning Service",
    categories: [
      "React & TypeScript",
      "CSS Architecture",
      "Motion Systems",
      "Client-side Form Validation",
      "Responsive Grids",
    ],
    accentHue: "#9e7bff",
  },
  {
    id: "backend-apis",
    index: "(02)",
    title: "Backend & APIs",
    track: "Programming",
    summary:
      "Node.js and Express APIs with validated submissions, MongoDB persistence, protected operator workflows, and Stripe payment integrations.",
    exampleWork: "NWA Second Stage Transition · Politely Handled Booking",
    categories: [
      "Node.js & Express",
      "Zod Validation",
      "MongoDB & Mongoose",
      "Stripe Checkout & Webhooks",
      "Rate Limits & Access Control",
      "Supabase & Edge Functions",
    ],
    accentHue: "#38c7b8",
  },
  {
    id: "graphic-brand",
    index: "(03)",
    title: "Graphic & Brand Design",
    track: "Graphics",
    summary:
      "Identity systems built to hold together from a 16px favicon to a city-wide poster campaign. Clear mark geometry, strict grids, and usable brand books.",
    exampleWork: "ZURIE · Foster Brand Guideline · Fresh Farm / Agri-Tech",
    categories: [
      "Brand Identity",
      "Logo Design",
      "Visual Systems",
      "Typography",
      "Guidelines",
      "Posters & Collateral",
    ],
    accentHue: "#5c8dff",
  },
  {
    id: "design-systems",
    index: "(04)",
    title: "Design Systems & Full-Stack Delivery",
    track: "Hybrid",
    summary:
      "Connecting brand tokens directly to component libraries and typed API contracts so product teams ship cohesive features faster.",
    exampleWork: "Tokenized Glass UI + End-to-End TypeScript Pipelines",
    categories: [
      "Design Tokens",
      "Component Libraries",
      "Full-Stack TypeScript",
      "API Contracts",
      "Static & Cloud Deploys",
    ],
    accentHue: "#e4b872",
  },

];

export const APPROACH_COPY = {
  index: "(00)",
  eyebrow: "How I work",
  meta: "Design × Backend",
  segments: [
    {
      text: "Design informs my APIs and backend rigor shapes my UI.",
      strong: true,
    },
    {
      text: " Typography taught me hierarchy and naming discipline, so endpoints, DTOs and error payloads leave no ambiguity on first scan. That same structure runs in reverse: ",
      strong: false,
    },
    {
      text: "strong typing, clean module boundaries and predictable state",
      strong: true,
    },
    {
      text: " carry straight from NestJS and Java into design tokens and React components. With ",
      strong: false,
    },
    { text: "one person across the handoff", strong: true },
    {
      text: " from brand deck and Figma to frontend and production API, nothing gets lost in translation and visual intent survives deployment.",
      strong: false,
    },
  ],
} as const;

export const TECH_STACK: StackItem[] = [
  {
    id: "nestjs",
    name: "NestJS",
    category: "Backend",
    proficiency: "Specialty",
    logoKey: "nestjs",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    proficiency: "Specialty",
    logoKey: "nodejs",
  },
  {
    id: "express",
    name: "Express",
    category: "Backend",
    proficiency: "Specialty",
    logoKey: "express",
  },
  {
    id: "java",
    name: "Java",
    category: "Backend",
    proficiency: "Specialty",
    logoKey: "java",
  },
  {
    id: "spring-boot",
    name: "Spring Boot",
    category: "Backend",
    proficiency: "Core",
    logoKey: "springboot",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Language",
    proficiency: "Fluent",
    logoKey: "typescript",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Language",
    proficiency: "Fluent",
    logoKey: "javascript",
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    proficiency: "Core",
    logoKey: "react",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Infra",
    proficiency: "Core",
    logoKey: "postgresql",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Infra",
    proficiency: "Core",
    logoKey: "mongodb",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Infra",
    proficiency: "Core",
    logoKey: "docker",
  },
  {
    id: "figma",
    name: "Figma",
    category: "Design",
    proficiency: "Core",
    logoKey: "figma",
  },
  {
    id: "illustrator",
    name: "Illustrator",
    category: "Design",
    proficiency: "Core",
    logoKey: "illustrator",
  },
  {
    id: "photoshop",
    name: "Photoshop",
    category: "Design",
    proficiency: "Core",
    logoKey: "photoshop",
  },
  {
    id: "coreldraw",
    name: "CorelDRAW",
    category: "Design",
    proficiency: "Core",
    logoKey: "coreldraw",
  },
  {
    id: "ai-prompting",
    name: "AI Prompting",
    category: "AI",
    proficiency: "Core",
    logoKey: "ai-prompting",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "politely-handled-booking",
    index: "01",
    title: "Politely Handled Booking Platform",
    track: "Programming",
    year: "Unlisted",
    hook: "A guided salon booking flow connects service selection, appointment availability, and online deposits.",
    shortDescription:
      "A React and TypeScript booking experience built with Redux Toolkit, Supabase, and Stripe. The flow covers service options, appointment selection, customer details, and deposit payment.",
    tags: ["React", "TypeScript", "Supabase", "Stripe", "Booking"],
    tools: ["React", "TypeScript", "Redux Toolkit", "Supabase", "Stripe"],
    accentGradient: ["#143e47", "#1d3666"],
    coverImage: "/images/politelyHandledHeroPage.png",
    rightsStatus: "Verified",
    repoUrl: "https://github.com/Autridge/PolitelyHandled--Website",
    liveUrl: "https://www.politelyhandled.com/",
    programming: {
      problem:
        "Customers need to choose a service and add-ons, find an available appointment, enter their details, and pay a deposit in one clear flow.",
      architecture:
        "A React Router booking page coordinates a multi-step flow through Redux Toolkit. Supabase supplies service and booking data, while a Supabase Edge Function creates Stripe PaymentIntents and Stripe Elements handles payment. The client calculates available slots from existing bookings and configured business hours.",
      outcome:
        "The repository implements a live service-to-payment booking flow with Supabase persistence. No usage or conversion metrics are published in the repository.",
      codeSnippet: {
        filename: "src/store/index.ts",
        language: "typescript",
        code: `const { data, error } = await bookingsTable()
  .insert({
    client_name: payload.clientName,
    service_id: payload.serviceId,
    appointment_date: payload.appointmentDate,
    appointment_time: payload.appointmentTime,
    deposit_amount: payload.depositAmount ?? 25.0,
    deposit_paid: true,
    status: "confirmed",
  })
  .select()
  .single();

if (error) return rejectWithValue(error);
return data;`,
      },
      moduleGraph: [
        {
          name: "Booking Route",
          role: "Multi-step customer flow",
          connectsTo: ["Redux Booking State", "Stripe Elements"],
        },
        {
          name: "Redux Booking State",
          role: "Service, date, and customer data",
          connectsTo: ["Supabase Data", "Booking Route"],
        },
        {
          name: "Supabase Data",
          role: "Services and booking records",
          connectsTo: ["Supabase Edge Function"],
        },
        {
          name: "Supabase Edge Function",
          role: "Creates Stripe PaymentIntent",
          connectsTo: ["Stripe Elements"],
        },
      ],
      endpoints: [],
    },
  },
  {
    slug: "nwa-second-stage-transition",
    index: "02",
    title: "NWA Second Stage Transition",
    track: "Programming",
    year: "2026",
    hook: "A nonprofit platform connects community support workflows, protected administration, and Stripe donations.",
    shortDescription:
      "A React and TypeScript nonprofit website backed by an Express and MongoDB API for public submissions, private operator workflows, and Stripe Checkout donations.",
    tags: ["React", "TypeScript", "Express", "MongoDB", "Stripe"],
    tools: ["React", "TypeScript", "Redux Toolkit", "Express", "Mongoose", "Stripe"],
    accentGradient: ["#2b2654", "#163f4f"],
    coverImage: "/images/nwaHeroPage.png",
    rightsStatus: "Verified",
    repoUrl: "https://github.com/Autridge/NWA-Transition",
    liveUrl: "https://www.nwasecondstagetransition.org/",
    programming: {
      problem:
        "The organization needs accessible public forms for support and participation, while keeping operational data private and accepting donations through a trusted payment flow.",
      architecture:
        "A React and TypeScript client calls an Express API backed by Mongoose. Zod schemas validate submissions; shared rate limits protect public forms, and private operator routes have additional access controls. Donations use Stripe-hosted Checkout with signed webhook confirmation, and the API is exposed through a serverless adapter.",
      outcome:
        "The deployed site provides public contact, assessment, volunteer, event registration, and donation flows. Payment records are confirmed by signed Stripe webhooks; no traffic or donation metrics are published.",
      codeSnippet: {
        filename: "server/routes/assessments.js",
        language: "javascript",
        code: `import { submissions } from '../services/submissions.js';
import { validate, assessmentInput } from '../middleware/validation.js';

router.post('/', validate(assessmentInput), submissions.assessment);`,
      },
      moduleGraph: [
        {
          name: "React Client",
          role: "Public service and donation UI",
          connectsTo: ["Express API"],
        },
        {
          name: "Express API",
          role: "Routes, validation, rate limits",
          connectsTo: ["MongoDB", "Stripe Checkout"],
        },
        {
          name: "MongoDB",
          role: "Mongoose application records",
          connectsTo: [],
        },
        {
          name: "Stripe Checkout",
          role: "Hosted donation payment flow",
          connectsTo: ["MongoDB"],
        },
      ],
      endpoints: [
        { method: "POST", path: "/api/contacts", summary: "Validates and routes public contact submissions" },
        { method: "POST", path: "/api/assessments", summary: "Validates assessment requests" },
        { method: "POST", path: "/api/event-registrations", summary: "Validates event registrations" },
        { method: "POST", path: "/api/volunteers", summary: "Validates volunteer submissions" },
        { method: "POST", path: "/api/donations/checkout", summary: "Creates a Stripe-hosted donation checkout" },
        { method: "POST", path: "/api/donations/webhook", summary: "Processes signed Stripe payment events" },
      ],
    },
  },
  {
    slug: "emw-cleaning-service",
    index: "03",
    title: "EMW Cleaning Service Website",
    track: "Programming",
    year: "Unlisted",
    hook: "A responsive service website organizes cleaning options, pricing information, and a guided quote request interface.",
    shortDescription:
      "A React and TypeScript marketing site built with Vite and Tailwind. Service and pricing content are centralized, and service selection can prefill the quote form.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Marketing Site"],
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Anime.js"],
    accentGradient: ["#193b47", "#352654"],
    coverImage: "/images/emwHeroPage.png",
    rightsStatus: "Verified",
    repoUrl: "https://github.com/Autridge/EMW-Cleaning-Service",
    liveUrl: "https://www.emwcleaningllc.com/",
    programming: {
      problem: "Visitors need to understand the cleaning services and pricing, then prepare a quote request with the relevant service selected.",
      architecture: "A single-page React application composes service, pricing, and contact sections from reusable components. Shared content and pricing data live in dedicated modules; App state passes a selected service into QuoteForm. The form validates in the browser and displays local confirmation state.",
      outcome: "The repository contains the responsive marketing site and client-side quote interface. The quote form currently validates locally and displays a confirmation state; it does not send or persist a request to a backend.",
      codeSnippet: {
        filename: "src/components/QuoteForm.tsx",
        language: "typescript",
        code: `const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }
  setSubmitted(true);
};`,
      },
      moduleGraph: [
        {
          name: "App State",
          role: "Selected service context",
          connectsTo: ["Page Sections", "QuoteForm"],
        },
        {
          name: "Page Sections",
          role: "Services, pricing, and content",
          connectsTo: ["Content & Pricing Data"],
        },
        {
          name: "Content & Pricing Data",
          role: "Centralized site copy and plan metadata",
          connectsTo: ["Page Sections"],
        },
        {
          name: "QuoteForm",
          role: "Client-side validation and state",
          connectsTo: [],
        },
      ],
      endpoints: [],
    },
  },
  {
    slug: "zurie",
    index: "04",
    title: "ZURIE",
    track: "Graphics",
    year: "Unlisted",
    hook: "A personal-care identity built around African roots, thoughtful self-care, and a distinctive custom wordmark.",
    shortDescription:
      "A beauty and personal-care brand system spanning custom typography, packaging, social graphics, and campaign applications.",
    tags: ["Brand Identity", "Packaging", "Typography", "Personal Care"],
    tools: ["Brand Strategy", "Logo Design", "Typography", "Packaging Design"],
    accentGradient: ["#65745A", "#755747"],
    coverImage: "/images/Zurie-Branding/Packaging-Bottle.png",
    rightsStatus: "Verified",
    externalUrl: "https://www.behance.net/gallery/257912399/ZURIE",
    graphics: {
      brief:
        "Position ZURÌÈ as an accessible-premium beauty brand that celebrates individual beauty through thoughtfully presented personal-care products, beginning with hair-growth oil.",
      concept:
        "“Rooted in beauty. Made for you.” anchors a warm, editorial identity. A custom sculpted serif wordmark and grave accent give the brand a recognizable signature, balanced by clean sans-serif typography, soft ivory space, and earthy color.",
      process:
        "The supplied boards document the mission and positioning, custom logo construction, typography and color system, then apply the identity across product packaging, social media, bags, apparel, and billboard mockups.",
      outcome:
        "A consistent visual identity carries the brand across hair-growth oil, skincare, body-care packaging, promotional graphics, and physical brand touchpoints.",
      palette: [
        { name: "Espresso Black", hex: "#25221F", role: "Primary dark" },
        { name: "Warm Ivory", hex: "#F5EFE6", role: "Primary light" },
        { name: "Cocoa Brown", hex: "#755747", role: "Earthy accent" },
        { name: "Champagne Taupe", hex: "#B49A7A", role: "Warm neutral" },
        { name: "Sage Green", hex: "#65745A", role: "Botanical accent" },
        { name: "Muted Rose", hex: "#A95F63", role: "Color accent" },
      ],
      typeSpecimen: {
        displayFont: "Kobru",
        bodyFont: "Plus Jakarta Sans",
        sampleLine: "Rooted in beauty. Made for you.",
        note: "The supplied typography board identifies Kobru as the primary typeface and Plus Jakarta Sans as the secondary family.",
      },
      deliverables: [
        {
          id: "zurie-positioning",
          caption: "Positioning and brand mission",
          kind: "Identity Sheet",
          imageSrc: "/images/Zurie-Branding/Mission%20%26%20Statement.png",
          placeholderNote: "Brand positioning and mission board.",
          aspect: "16/10",
        },
        {
          id: "zurie-logo",
          caption: "Custom ZURÌÈ wordmark construction",
          kind: "Logo",
          imageSrc: "/images/Zurie-Branding/Logo%20Visulaization.png",
          placeholderNote: "Custom wordmark and letterform construction.",
          aspect: "16/10",
        },
        {
          id: "zurie-colors",
          caption: "Brand color palette",
          kind: "Identity Sheet",
          imageSrc: "/images/Zurie-Branding/Colors.png",
          placeholderNote: "Brand color specifications.",
          aspect: "16/10",
        },
        {
          id: "zurie-type",
          caption: "Primary and secondary typography",
          kind: "Identity Sheet",
          imageSrc: "/images/Zurie-Branding/Typography.png",
          placeholderNote: "Typography specimens.",
          aspect: "16/10",
        },
        {
          id: "zurie-packaging",
          caption: "Hair, body, and skincare packaging",
          kind: "Mockup",
          imageSrc: "/images/Zurie-Branding/Packaging-Bottle.png",
          placeholderNote: "Personal-care packaging mockup.",
          aspect: "16/10",
        },
        {
          id: "zurie-skincare",
          caption: "Skincare product range",
          kind: "Mockup",
          imageSrc: "/images/Zurie-Branding/SkinCare.png",
          placeholderNote: "Skincare product presentation.",
          aspect: "16/10",
        },
        {
          id: "zurie-social",
          caption: "Social media campaign graphics",
          kind: "Poster",
          imageSrc: "/images/Zurie-Branding/Social%20Media.png",
          placeholderNote: "Social campaign examples.",
          aspect: "16/10",
        },
        {
          id: "zurie-bag",
          caption: "Branded shopping bag",
          kind: "Mockup",
          imageSrc: "/images/Zurie-Branding/Shopping%20Bag.png",
          placeholderNote: "Retail packaging application.",
          aspect: "16/10",
        },
        {
          id: "zurie-billboard",
          caption: "Outdoor campaign application",
          kind: "Mockup",
          imageSrc: "/images/Zurie-Branding/Billboard.png",
          placeholderNote: "Outdoor campaign mockup.",
          aspect: "16/10",
        },
      ],
      credits: [],
    },
  },
  {
    slug: "foster-brand-guideline",
    index: "05",
    title: "Foster Brand Guideline",
    track: "Graphics",
    year: "Unlisted",
    hook: "A lively food-delivery identity connecting Liberian food culture, local vendors, and a memorable tongue-marked wordmark.",
    shortDescription:
      "Brand identity and guideline system for a food delivery and marketplace platform connecting customers with restaurants, home cooks, and small food vendors.",
    tags: ["Brand Identity", "Food Delivery", "Brand Guidelines", "Liberia"],
    tools: ["Brand Strategy", "Logo Design", "Typography", "Campaign Design", "Mockups"],
    accentGradient: ["#009e3e", "#f7f419"],
    coverImage: "/images/Foster%20Branding/Screenshot%202026-12-26%20002954.png",
    rightsStatus: "Verified",
    externalUrl:
      "https://www.behance.net/gallery/223040145/Foster-Brand-Guideline",
    graphics: {
      brief:
        "Foster is presented as a food-delivery and marketplace platform connecting customers with restaurants, home-cooked meals, and small food vendors, with a focus on local flavors and supporting small businesses.",
      concept:
        "The identity pairs a rounded, energetic Foster wordmark with a stylized tongue motif inside the “o,” linking the name to the pleasure of food. Bright green, vivid yellow, and pale lime give the system an upbeat, high-visibility feel; “Crave it, foster!” carries that voice into campaign applications.",
      process:
        "The supplied guideline boards move from brand story and logo rationale through standalone symbol variations, the color palette, and primary and secondary type. Mockups show the system across campaign imagery, staff IDs, apparel, a tote, and a delivery box.",
      outcome:
        "A flexible identity system connects the food marketplace’s customer-facing campaign voice with practical delivery and staff touchpoints.",
      palette: [
        { name: "Foster Green", hex: "#009E3E", role: "Primary brand color" },
        { name: "Craving Yellow", hex: "#F7F419", role: "High-energy accent" },
        { name: "Pale Lime", hex: "#D7F7BE", role: "Light background" },
      ],
      typeSpecimen: {
        displayFont: "Eczar",
        bodyFont: "Lexend",
        sampleLine: "Crave it, foster!",
        note: "The supplied guideline identifies Eczar as the primary typeface and Lexend as the secondary family.",
      },
      deliverables: [
        {
          id: "foster-guideline-cover",
          caption: "Foster brand guideline cover and wordmark",
          kind: "Brand Guidelines",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20002954.png",
          placeholderNote: "Guideline cover and primary wordmark.",
          aspect: "16/10",
        },
        {
          id: "foster-about",
          caption: "Brand story and campaign line",
          kind: "Identity Sheet",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003111.png",
          placeholderNote: "Brand story and voice.",
          aspect: "16/10",
        },
        {
          id: "foster-wordmark",
          caption: "Wordmark and logo rationale",
          kind: "Logo",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003211.png",
          placeholderNote: "Primary logo and rationale.",
          aspect: "16/10",
        },
        {
          id: "foster-symbol",
          caption: "Standalone tongue symbol",
          kind: "Logo",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003334.png",
          placeholderNote: "Standalone brand mark.",
          aspect: "16/10",
        },
        {
          id: "foster-tote",
          caption: "Tote bag identity application",
          kind: "Mockup",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003554.png",
          placeholderNote: "Branded tote application.",
          aspect: "16/10",
        },
        {
          id: "foster-color",
          caption: "Brand palette and outdoor campaign",
          kind: "Identity Sheet",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003640.png",
          placeholderNote: "Palette and campaign example.",
          aspect: "16/10",
        },
        {
          id: "foster-campaign",
          caption: "Campaign creative: “We deliver happiness!”",
          kind: "Poster",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003708.png",
          placeholderNote: "Campaign art direction and messaging.",
          aspect: "16/10",
        },
        {
          id: "foster-type-primary",
          caption: "Primary typeface: Eczar",
          kind: "Identity Sheet",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003734.png",
          placeholderNote: "Primary type specimen.",
          aspect: "16/10",
        },
        {
          id: "foster-type-secondary",
          caption: "Secondary typeface: Lexend",
          kind: "Identity Sheet",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003817.png",
          placeholderNote: "Secondary type specimen.",
          aspect: "16/10",
        },
        {
          id: "foster-id-cards",
          caption: "Staff identity cards",
          kind: "Mockup",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003838.png",
          placeholderNote: "Staff ID card mockup.",
          aspect: "16/10",
        },
        {
          id: "foster-apparel",
          caption: "Branded apparel",
          kind: "Mockup",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003901.png",
          placeholderNote: "Branded apparel mockup.",
          aspect: "16/10",
        },
        {
          id: "foster-delivery",
          caption: "Last-mile delivery packaging",
          kind: "Mockup",
          imageSrc: "/images/Foster%20Branding/Screenshot%202026-12-26%20003942.png",
          placeholderNote: "Delivery box mockup.",
          aspect: "16/10",
        },
      ],
      credits: [],
    },
  },
  {
    slug: "fresh-farm-agri-tech",
    index: "06",
    title: "Fresh Farm — Agri-Tech Brand & Landing Page",
    track: "Graphics",
    year: "2023",
    hook: "An agriculture identity and landing-page concept focused on connecting local farmers with retailers through a more sustainable produce supply chain.",
    shortDescription:
      "Fresh Farm’s field-and-seedling identity is carried into a responsive landing-page design for an agricultural technology and produce distribution platform.",
    tags: ["Brand Identity", "Agri-Tech", "Landing Page", "Sustainability"],
    tools: ["Brand Strategy", "Logo Design", "Typography", "UI Design", "Web Design"],
    accentGradient: ["#39b54a", "#131826"],
    coverImage: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004244.png",
    rightsStatus: "Verified",
    externalLinks: [
      { label: "Fresh Farm Branding", url: "https://www.behance.net/gallery/176866933/Fresh-Farm-Branding" },
      { label: "Agri-Tech Landing Page", url: "https://www.behance.net/gallery/177533047/Agri-Tech-Landing-Page" },
    ],
    graphics: {
      brief:
        "Fresh Farm aims to improve how fresh produce is sourced and distributed by connecting local farmers with retailers. The concept emphasizes reliable distribution, quality produce, sustainable practices, and reducing food waste.",
      concept:
        "A simple field, seedling, and sun symbol sits with a clean lowercase wordmark to express agriculture, growth, and technology. Dark navy grounds the bright produce green and pale yellow-green palette. The landing-page concept extends the identity through a clear navigation, farmer and retailer stories, service and technology sections, and direct calls to action.",
      process:
        "The supplied identity boards show the logo concept and lockups, color palette, and Lufga type system. The landing-page screens apply those elements to the hero, about and services content, technology and sustainability section, mobile app promotion, and closing call to action.",
      outcome:
        "The combined presentation brings the visual identity and landing-page concept together as one agriculture-focused brand system. App screens are shown as design mockups; they are not evidence of a released mobile product.",
      palette: [
        { name: "Midnight Navy", hex: "#131826", role: "Primary dark" },
        { name: "Field Green", hex: "#2D4A21", role: "Deep agricultural green" },
        { name: "Produce Green", hex: "#39B54A", role: "Primary brand accent" },
        { name: "Harvest Lime", hex: "#F5F97F", role: "Bright highlight" },
      ],
      typeSpecimen: {
        displayFont: "Lufga",
        bodyFont: "Lufga",
        sampleLine: "Transforming the way we source and distribute fresh produce.",
        note: "The supplied typography board identifies Lufga as Fresh Farm’s official typeface.",
      },
      deliverables: [
        {
          id: "freshfarm-identity-cover",
          caption: "Fresh Farm identity over agricultural landscape",
          kind: "Identity Sheet",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004244.png",
          placeholderNote: "Fresh Farm identity introduction.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-logo-dark",
          caption: "Wordmark and symbol on dark background",
          kind: "Logo",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004348.png",
          placeholderNote: "Primary logo presentation.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-story",
          caption: "Fresh Farm mission and positioning",
          kind: "Identity Sheet",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004421.png",
          placeholderNote: "Brand positioning and mission.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-agritech-board",
          caption: "Agri-tech identity and imagery direction",
          kind: "Identity Sheet",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004458.png",
          placeholderNote: "Agri-tech visual direction.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-logo-concept",
          caption: "Logo concept: field, leaves, and sun",
          kind: "Logo",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004524.png",
          placeholderNote: "Logo symbol rationale.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-logo-lockups",
          caption: "Vertical and horizontal logo lockups",
          kind: "Logo",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004553.png",
          placeholderNote: "Responsive logo arrangements.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-palette",
          caption: "Fresh Farm color palette",
          kind: "Identity Sheet",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004622.png",
          placeholderNote: "Brand color specifications.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-typography",
          caption: "Lufga typography specimen",
          kind: "Identity Sheet",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004701.png",
          placeholderNote: "Brand typography specimen.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-campaign",
          caption: "Outdoor campaign applications",
          kind: "Poster",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004719.png",
          placeholderNote: "Campaign mockups in public space.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-delivery",
          caption: "Produce delivery and branded transport",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004745.png",
          placeholderNote: "Last-mile delivery applications.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-truck",
          caption: "Branded produce delivery truck",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004803.png",
          placeholderNote: "Branded delivery vehicle.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-field-logo",
          caption: "Fresh Farm logo in field setting",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Screenshot%202026-12-26%20004824.png",
          placeholderNote: "Identity in an agricultural setting.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-web-hero",
          caption: "Landing page hero and navigation",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Landing%20Page/Screenshot%202026-12-26%20005023.png",
          placeholderNote: "Landing page hero concept.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-web-about",
          caption: "Landing page: bridging farmers and retailers",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Landing%20Page/Screenshot%202026-12-26%20005042.png",
          placeholderNote: "About section concept.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-web-services",
          caption: "Landing page: farmer and retailer services",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Landing%20Page/Screenshot%202026-12-26%20005101.png",
          placeholderNote: "Services section concept.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-web-approach",
          caption: "Landing page: technology and sustainability",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Landing%20Page/Screenshot%202026-12-26%20005122.png",
          placeholderNote: "Technology and sustainability section concept.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-web-mobile",
          caption: "Mobile produce shopping app promotion",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Landing%20Page/Screenshot%202026-12-26%20005140.png",
          placeholderNote: "Mobile app promotion concept.",
          aspect: "16/10",
        },
        {
          id: "freshfarm-web-join",
          caption: "Landing page closing call to action and footer",
          kind: "Mockup",
          imageSrc: "/images/FreshFarm%20Branding/Landing%20Page/Screenshot%202026-12-26%20005153.png",
          placeholderNote: "Closing call to action and footer concept.",
          aspect: "16/10",
        },
      ],
      credits: [],
    },
  },

];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "the-gym-rwanda-phase-2",
    dateTime: "2026-10",
    displayDate: "Oct 2026 — Present",
    title: "Software Engineering Trainee/Coach (Phase 2)",
    organization: "The Gym Rwanda",
    location: "Kigali, Rwanda",
    track: "Programming",
    summary:
      "Advanced specialized software engineering training focused on full-stack application architecture, microservices, and production readiness.",
    highlights: [
      "Deepening backend engineering in Java, Spring Boot, and NestJS",
      "Collaborating on team code architecture, automated testing pipelines, and technical design specs",
      "Mentoring junior trainees on JavaScript/TypeScript, React, and Node.js",
    ],
    inProgress: true,
  },
  {
    id: "nwa-second-stage",
    dateTime: "2026-11",
    displayDate: "Nov 2026",
    title: "Full-Stack Web Developer (Contract)",
    organization: "NWA Second Stage Transition",
    location: "Remote (Arkansas, US)",
    track: "Programming",
    summary:
      "Architected, migrated, and deployed a full-stack nonprofit web application with online payments and custom email routing.",
    highlights: [
      "Deployed production platform (nwasecondstagetransition.org) on Vercel with an Express serverless API and MongoDB",
      "Integrated Stripe Checkout and automated Gmail SMTP notifications",
      "Managed HostGator DNS/nameserver migration and custom organization email setup",
    ],
  },
  {
    id: "the-gym-rwanda-phase-1",
    dateTime: "2026-07",
    displayDate: "Jul 2025 — Oct 2, 2026",
    title: "Software Engineering Trainee (Phase 1)",
    organization: "The Gym Rwanda · ULK Cohort",
    location: "Kigali, Rwanda",
    track: "Programming",
    summary:
      "Completed foundational software engineering training focused on full-stack development, JavaScript/TypeScript with framework like React, and backend architecture with NestJS and Node.js.",
    highlights: [
      "Co-built the MoniShare car-sharing backend with TypeScript, PostgreSQL, and Docker",
      "Engineered transactional booking CRUD endpoints, error handling, and admin role-based user management",
      "Shipped through GitHub pull request reviews, senior coach evaluations, and automated CI test-and-build pipelines",
    ],
  },
  {
    id: "oseas-hackathon",
    dateTime: "2026-09",
    displayDate: "Sep — Oct 2026",
    title: "Open Source Hackathon Engineer",
    organization: "OSEAS Hackathon · EnAccess MicroPowerManager",
    location: "Kigali, Rwanda",
    track: "Programming",
    summary:
      "Built an open-source WhatsApp notification channel plugin for MicroPowerManager during the 2026 Open Source in Energy Access Symposium Hackathon.",
    highlights: [
      "Implemented secure webhook handling, delivery tracking, and message history workflows",
      "Collaborated on plugin architecture, PR reviews, and integration documentation for operators",
      "Attended the Open Source Kigali workshop at the Digital Transformation Center (Jul 2026)",
    ],
  },
  {
    id: "politely-handled",
    dateTime: "2026-05",
    displayDate: "May — Oct 2026",
    title: "Full-Stack Developer",
    organization: "Politely Handled LLC",
    location: "Remote",
    track: "Programming",
    summary:
      "Designed and launched an end-to-end appointment booking and deposit payment platform.",
    highlights: [
      "Built client and booking flows with React, TypeScript, Redux Toolkit, and Tailwind CSS on Hostinger",
      "Wired Supabase Edge Functions with Stripe deposit checkout, Twilio SMS alerts, and Nodemailer confirmations",
    ],
  },
  {
    id: "flair-media",
    dateTime: "2025-11",
    displayDate: "Jan 2024 — Aug 2026",
    title: "Creative Director & Co-Founder",
    organization: "Flair Media Inc.",
    location: "Monrovia, Liberia (Remote)",
    track: "Graphics",
    summary:
      "Delivered visual identity systems, official brand guidelines, outdoor signage, and promotional marketing collateral for national institutions and commercial enterprises.",
    highlights: [
      "National Oil Company of Liberia (NOCAL): Complete brand identity system, visual guidelines, and outdoor signage print design",
      "TipMe Liberia: Complete fintech branding package, visual identity assets, and campaign graphics",
      "Liberia Standards Authority (LiSA): Complete institutional branding, logo system, and official visual standards",
      "Radio Entertainment Limited: Social media flyers and event promotional campaign graphics",
    ],
  },
  {
    id: "drip-town",
    dateTime: "2025-03",
    displayDate: "Mar 2025 — Present",
    title: "Founder & Brand Designer",
    organization: "Drip Town (DRPTWN)",
    location: "Kigali, Rwanda",
    track: "Graphics",
    summary:
      'Building an independent streetwear label guided by the motto "Live your vibe. Wear your passion."',
    highlights: [
      "Created the DRPTWN brand identity, typography language, and visual asset system",
      "Designed apparel lines spanning jerseys, t-shirts, and crop tops using Adobe Photoshop and Figma",
    ],
    inProgress: true,
  },
  {
    id: "ulk-csse",
    dateTime: "2023-05",
    displayDate: "May 2023 — Present",
    title: "B.Sc. in Computer Science & Software Engineering (Year 4)",
    organization: "Kigali Independent University (ULK)",
    location: "Kigali, Rwanda",
    track: "Education",
    summary:
      "Pursuing an undergraduate Software Engineering degree with focus on backend systems, usability engineering, and full-stack software architecture.",
    highlights: [
      "Currently in Year 4 (2026/2027 academic year, CSSE Day program)",
      "Focusing backend specialization on Java (21/25), Spring Boot, and NestJS alongside university coursework",
    ],
    inProgress: true,
  },
  {
    id: "independent-design-practice",
    dateTime: "2023-01",
    displayDate: "2023 — Present",
    title: "Graphic & UI/UX Designer",
    organization: "Independent Practice · Behance (behance.net/autridgemorris)",
    location: "Monrovia & Kigali",
    track: "Graphics",
    summary:
      "Designing visual identity systems, brand marks, packaging, and marketing collateral for private labels and consumer products.",
    highlights: [
      "Published flagship visual identity case study ND1 PROJECT on Behance",
      "Brand identity, packaging, and logo design for Zurie, Foster, and Vibez Vodka Energy Mix",
      "Created high-conversion social media promotional flyers and print-ready digital assets",
    ],
  },
  {
    id: "cyprus-international-university",
    dateTime: "2021-10",
    displayDate: "Oct 2021 — Sep 2022",
    title: "Undergraduate Studies in Software Engineering",
    organization: "Cyprus International University (CIU)",
    location: "Nicosia, Northern Cyprus",
    track: "Education",
    summary:
      "Studied foundational software engineering, algorithms, and computing fundamentals in an international academic setting.",
    highlights: [
      "Completed coursework in programming logic, algorithms, and computing foundations",
      "Transitioned higher education studies to Kigali Independent University (ULK) in Rwanda in 2023",
    ],
  },
  {
    id: "st-michael-high-school",
    dateTime: "2021-01",
    displayDate: "Jan 2021",
    title: "High School Diploma (Graduate)",
    organization: "St. Michael Catholic High School",
    location: "Monrovia, Liberia",
    track: "Education",
    summary:
      "Completed secondary education and graduated with a high school diploma.",
    highlights: [
      "Graduated January 2021",
      "Built core foundations in mathematics, science, and computing",
    ],
  },
];

export const ABOUT_COPY = {
  headline: "Two crafts, one system of thought.",
  lead: "I am Autridge B. Morris—a backend engineer who designs, and a graphic designer who engineers. Originally from Monrovia, Liberia and based in Kigali, Rwanda, I work across server-side architecture and brand identity.",
  paragraphs: [
    "Most teams treat visual design and backend engineering as opposite ends of a hallway. In practice, both are exercises in structure: defining clear primitives, enforcing constraints, and removing noise until only what works remains.",
    "On the engineering side, my deepest strength is backend architecture—NestJS, Node.js, Express, and Java—paired with fluent TypeScript and JavaScript across full-stack React builds. On the design side, I build logos, visual identities, posters, and brand guidelines meant to survive real production.",
    "On Behance, I share graphic design work from Kigali, Rwanda. My profile lists me as a Graphic Designer at Flair Media and available for freelance and full-time opportunities.",
  ],
};
