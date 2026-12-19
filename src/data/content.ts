export type Track = "Graphics" | "Programming";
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
    "A graphic designer who engineers, and a backend engineer who designs.",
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
    id: "graphic-brand",
    index: "(01)",
    title: "Graphic & Brand Design",
    track: "Graphics",
    summary:
      "Identity systems built to hold together from a 16px favicon to a city-wide poster campaign. Clear mark geometry, strict grids, and usable brand books.",
    exampleWork: "ND1 PROJECT · Monrovia Art Project [CONFIRM RIGHTS]",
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
    id: "frontend-eng",
    index: "(02)",
    title: "Frontend Engineering",
    track: "Programming",
    summary:
      "Accessible, responsive React and TypeScript interfaces that honor every pixel of the visual system without sacrificing Lighthouse speed or semantics.",
    exampleWork:
      "Dual-Track Design Portfolio · Interactive Web Clients [PLACEHOLDER]",
    categories: [
      "React & TypeScript",
      "CSS Architecture",
      "Motion Systems",
      "WCAG AA Accessibility",
      "Responsive Grids",
    ],
    accentHue: "#9e7bff",
  },
  {
    id: "backend-apis",
    index: "(03)",
    title: "Backend & APIs",
    track: "Programming",
    summary:
      "My deepest engineering strength. Modular NestJS services, Node.js/Express APIs, and strongly-typed Java systems engineered for clarity, testability, and throughput.",
    exampleWork: "[PLACEHOLDER: FLAGSHIP NESTJS / JAVA API SERVICE]",
    categories: [
      "NestJS",
      "Node.js & Express",
      "Java",
      "REST Architecture",
      "Auth & RBAC",
      "Data Modeling",
    ],
    accentHue: "#38c7b8",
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
    slug: "zurie",
    index: "01",
    title: "ZURIE",
    track: "Graphics",
    year: "Unlisted",
    hook: "A Behance project by Autridge B. Morris.",
    shortDescription:
      "ZURIE is listed here from its Behance project link. The project page was not readable through the available web access, so its brief, visuals, process, and outcome remain unverified.",
    tags: ["Brand Design", "Behance Project"],
    tools: [],
    accentGradient: ["#3a204a", "#1b3557"],
    rightsStatus: "[CONFIRM RIGHTS]",
    externalUrl: "https://www.behance.net/gallery/257912399/ZURIE",
    graphics: {
      brief:
        "Project brief unavailable; Behance project page could not be retrieved.",
      concept:
        "Visual concept unavailable; no visual details have been inferred.",
      process:
        "Process details unavailable; Behance project page could not be retrieved.",
      outcome:
        "Outcome and deliverables unavailable; Behance project page could not be retrieved.",
      palette: [],
      typeSpecimen: {
        displayFont: "Unlisted",
        bodyFont: "Unlisted",
        sampleLine: "ZURIE",
        note: "Typefaces and project typography are unverified.",
      },
      deliverables: [],
      credits: [
        "Behance profile owner: Autridge B. Morris; client and collaborator credits unverified.",
      ],
    },
  },
  {
    slug: "nestjs-modular-api",
    index: "02",
    title: "[PROJECT TITLE: NestJS Core API]",
    track: "Programming",
    year: "[YEAR]",
    hook: "A modular NestJS and TypeScript backend built around clean domain boundaries, typed DTO validation, and predictable REST contracts.",
    shortDescription:
      "Placeholder Programming case study showcasing my primary backend stack (NestJS, Node.js, TypeScript). Swap in your real service name, endpoints, and GitHub link in src/data/content.ts.",
    tags: ["NestJS", "TypeScript", "REST API", "Backend"],
    tools: ["NestJS", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
    accentGradient: ["#143e47", "#1d3666"],
    rightsStatus: "[PLACEHOLDER]",
    repoUrl: "[YOUR GITHUB REPO URL]",
    liveUrl: "[OPTIONAL LIVE API DOCS URL]",
    programming: {
      problem:
        "[PLACEHOLDER — Describe the real engineering bottleneck: e.g., fragmented endpoints, inconsistent auth guards, or slow query paths that required a structured NestJS architecture.]",
      architecture:
        "Feature-isolated NestJS modules (`AuthModule`, `UsersModule`, `CatalogModule`, `AuditModule`) communicating through typed service interfaces, global validation pipes, and centralized exception filters.",
      outcome:
        "[PLACEHOLDER — Replace with real verified outcomes: e.g., OpenAPI specification, test coverage, deployment setup, or team handoff result.]",
      codeSnippet: {
        filename: "src/modules/orders/orders.controller.ts",
        language: "typescript",
        code: `@Controller('v1/orders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Roles(Role.ADMIN, Role.OPERATOR)
  create(@Body() dto: CreateOrderDto, @CurrentUser() actor: AuthActor) {
    return this.ordersService.createTransactional(dto, actor.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findByIdOrThrow(id);
  }
}`,
      },
      moduleGraph: [
        {
          name: "AppModule",
          role: "Root composition & config",
          connectsTo: ["AuthModule", "CoreDomainModule", "AuditModule"],
        },
        {
          name: "AuthModule",
          role: "JWT + RBAC Guards",
          connectsTo: ["UsersModule"],
        },
        {
          name: "CoreDomainModule",
          role: "Controllers, DTOs, Services",
          connectsTo: ["DatabaseModule", "AuditModule"],
        },
        {
          name: "DatabaseModule",
          role: "Transactional repository layer",
          connectsTo: [],
        },
      ],
      endpoints: [
        {
          method: "POST",
          path: "/api/v1/auth/login",
          summary: "Issues signed access & refresh token pair",
        },
        {
          method: "GET",
          path: "/api/v1/orders",
          summary: "Cursor-paginated query with filter validation",
        },
        {
          method: "POST",
          path: "/api/v1/orders",
          summary: "Idempotent transactional resource creation",
        },
        {
          method: "PATCH",
          path: "/api/v1/orders/:id/status",
          summary: "Role-gated state transition with audit entry",
        },
      ],
    },
  },
  {
    slug: "agri-tech-landing-page",
    index: "03",
    title: "Agri-Tech Landing Page",
    track: "Graphics",
    year: "2023",
    hook: "Welcome to the forefront of agricultural transformation",
    shortDescription:
      "A UI/UX design project in Autridge B. Morris’s Behance portfolio. Its detailed case study content and assets could not be retrieved, so no further design or outcome claims are included.",
    tags: ["UI/UX Design", "Landing Page", "Agri-Tech"],
    tools: [],
    accentGradient: ["#245343", "#9c7840"],
    rightsStatus: "[CONFIRM RIGHTS]",
    externalUrl:
      "https://www.behance.net/gallery/177533047/Agri-Tech-Landing-Page",
    graphics: {
      brief:
        "Project brief unavailable; Behance project page could not be retrieved.",
      concept:
        "Visual concept unavailable; no visual details have been inferred.",
      process:
        "Process details unavailable; Behance project page could not be retrieved.",
      outcome:
        "Outcome and deliverables unavailable; Behance project page could not be retrieved.",
      palette: [],
      typeSpecimen: {
        displayFont: "Unlisted",
        bodyFont: "Unlisted",
        sampleLine: "Agri-Tech Landing Page",
        note: "Typefaces and project typography are unverified.",
      },
      deliverables: [],
      credits: [
        "Behance profile owner: Autridge B. Morris; client and collaborator credits unverified.",
      ],
    },
  },
  {
    slug: "java-service-engine",
    index: "04",
    title: "[PROJECT TITLE: Java Service Engine]",
    track: "Programming",
    year: "[YEAR]",
    hook: "Strongly-typed Java backend service focused on clean domain modeling, concurrency safety, and clear operational boundaries.",
    shortDescription:
      "Placeholder case study representing my Java backend work. Replace with your real Java project, architecture notes, and repository link in src/data/content.ts.",
    tags: ["Java", "Backend", "API Design"],
    tools: ["Java", "REST", "SQL", "Docker"],
    accentGradient: ["#2b2654", "#163f4f"],
    rightsStatus: "[PLACEHOLDER]",
    repoUrl: "[YOUR GITHUB REPO URL]",
    programming: {
      problem:
        "[PLACEHOLDER — Describe the real problem solved in Java (data integrity, service orchestration, scheduling, or reporting pipeline).]",
      architecture:
        "Layered controller → service → repository separation with immutable request/response records, explicit domain exceptions, and deterministic integration tests.",
      outcome:
        "[PLACEHOLDER — Insert verified outcome or architecture benchmark.]",
      codeSnippet: {
        filename: "src/main/java/com/autridge/ledger/LedgerService.java",
        language: "java",
        code: `public final class LedgerService {
  private final LedgerRepository repository;

  public LedgerEntry post(PostEntryCommand cmd) {
    Objects.requireNonNull(cmd, "command must not be null");
    LedgerEntry entry = LedgerEntry.create(cmd.accountId(), cmd.amount(), cmd.currency());
    return repository.saveAndFlush(entry);
  }
}`,
      },
      moduleGraph: [
        {
          name: "ApiController",
          role: "HTTP boundary & validation",
          connectsTo: ["DomainService"],
        },
        {
          name: "DomainService",
          role: "Business invariants",
          connectsTo: ["RepositoryPort", "EventPublisher"],
        },
        {
          name: "RepositoryPort",
          role: "Relational persistence",
          connectsTo: [],
        },
      ],
      endpoints: [
        {
          method: "GET",
          path: "/api/health",
          summary: "Liveness & readiness check",
        },
        {
          method: "POST",
          path: "/api/v1/entries",
          summary: "Validates and commits domain record",
        },
        {
          method: "GET",
          path: "/api/v1/entries/:id",
          summary: "Retrieves immutable audit record",
        },
      ],
    },
  },
  {
    slug: "fresh-farm-branding",
    index: "05",
    title: "Fresh Farm Branding",
    track: "Graphics",
    year: "Unlisted",
    hook: "A Behance project by Autridge B. Morris.",
    shortDescription:
      "Fresh Farm Branding is listed in Autridge B. Morris’s Behance profile. The project page was not readable through the available web access, so its brief, visuals, process, and outcome remain unverified.",
    tags: ["Branding", "Behance Project"],
    tools: [],
    accentGradient: ["#356243", "#b18a46"],
    rightsStatus: "[CONFIRM RIGHTS]",
    externalUrl:
      "https://www.behance.net/gallery/176866933/Fresh-Farm-Branding",
    graphics: {
      brief:
        "Project brief unavailable; Behance project page could not be retrieved.",
      concept:
        "Visual concept unavailable; no visual details have been inferred.",
      process:
        "Process details unavailable; Behance project page could not be retrieved.",
      outcome:
        "Outcome and deliverables unavailable; Behance project page could not be retrieved.",
      palette: [],
      typeSpecimen: {
        displayFont: "Unlisted",
        bodyFont: "Unlisted",
        sampleLine: "Fresh Farm Branding",
        note: "Typefaces and project typography are unverified.",
      },
      deliverables: [],
      credits: [
        "Behance profile owner: Autridge B. Morris; client and collaborator credits unverified.",
      ],
    },
  },
  {
    slug: "express-realtime-fullstack",
    index: "06",
    title: "[PROJECT TITLE: Full-Stack Web App]",
    track: "Programming",
    year: "[YEAR]",
    hook: "Node.js + Express backend paired with a TypeScript React frontend—designed and built end-to-end.",
    shortDescription:
      "Placeholder full-stack case study showing how design tokens, React components, and an Express API work together as one coherent product.",
    tags: ["Node.js", "Express", "React", "Full-Stack"],
    tools: ["Node.js", "Express", "React", "TypeScript"],
    accentGradient: ["#193b47", "#352654"],
    rightsStatus: "[PLACEHOLDER]",
    repoUrl: "[YOUR GITHUB REPO URL]",
    programming: {
      problem: "[PLACEHOLDER — Describe the product goal and user workflow.]",
      architecture:
        "Express REST API with schema validation middleware, structured logging, and a typed React client consuming shared TypeScript response contracts.",
      outcome:
        "[PLACEHOLDER — Replace with real shipped outcome or client feedback.]",
      codeSnippet: {
        filename: "server/src/routes/projects.router.ts",
        language: "typescript",
        code: `router.get('/projects', async (req, res, next) => {
  try {
    const filter = parseTrackFilter(req.query.track);
    const items = await projectRepo.list({ track: filter });
    res.status(200).json({ count: items.length, data: items });
  } catch (error) {
    next(error);
  }
});`,
      },
      moduleGraph: [
        {
          name: "React Client",
          role: "Typed UI + Design Tokens",
          connectsTo: ["Express API"],
        },
        {
          name: "Express API",
          role: "Validation + Routing",
          connectsTo: ["Service Layer"],
        },
        {
          name: "Service Layer",
          role: "Business Rules + Storage",
          connectsTo: [],
        },
      ],
      endpoints: [
        {
          method: "GET",
          path: "/api/projects",
          summary: "Lists records filtered by category or track",
        },
        {
          method: "POST",
          path: "/api/inquiries",
          summary: "Validated submission endpoint with rate limit",
        },
      ],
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
  lead: "I am Autridge B. Morris—a graphic designer who engineers, and a backend engineer who designs. Originally from Monrovia, Liberia and based in Kigali, Rwanda, I work across brand identity and server-side architecture.",
  paragraphs: [
    "Most teams treat visual design and backend engineering as opposite ends of a hallway. In practice, both are exercises in structure: defining clear primitives, enforcing constraints, and removing noise until only what works remains.",
    "On the engineering side, my deepest strength is backend architecture—NestJS, Node.js, Express, and Java—paired with fluent TypeScript and JavaScript across full-stack React builds. On the design side, I build logos, visual identities, posters, and brand guidelines meant to survive real production.",
    "On Behance, I share graphic design work from Kigali, Rwanda. My profile lists me as a Graphic Designer at Flair Media and available for freelance and full-time opportunities.",
  ],
};
