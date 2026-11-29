export type Track = "Graphics" | "Programming";
export type MetalPreset = "chromatic" | "silver" | "gold";

export interface HeroStackImage {
  id: string;
  index: string;
  label: string;
  caption: string;
  /** Drop your 3 images in /public/images/ and set e.g. '/images/hero-1.jpg' */
  imageSrc?: string;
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
  category: "Backend" | "Language" | "Frontend" | "Design" | "Infra";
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
  // Switch to 'silver' or 'gold' after sampling ND1 exports in STYLE-NOTES.md
  metalPreset: "chromatic" as MetalPreset,
  wordmark: "Autridge",
  wordmarkSuffix: "Morris",
  fullName: "Autridge B. Morris",
  roleLine: "Backend Engineer & Graphic Designer",
  tagline:
    "A graphic designer who engineers, and a backend engineer who designs.",
  heroSubcopy:
    "I build resilient NestJS, Node.js, and Java backends alongside sharp brand identities and visual systems. Structure on the server; clarity on the canvas.",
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
    behanceNd1: "https://www.behance.net/gallery/259077491/ND1-PROJECT",
    github: "[YOUR GITHUB URL]",
    linkedin: "[YOUR LINKEDIN URL]",
    x: "[YOUR X / TWITTER URL]",
  },
  copyrightYear: "2026",
};

export const HERO_STACK_IMAGES: HeroStackImage[] = [
  {
    id: "hero-01",
    index: "01",
    label: "PORTRAIT // 01",
    caption: "Drop /public/images/hero-1.jpg",
    // imageSrc: '/images/hero-1.jpg',
    alt: "Autridge B. Morris — portrait frame 01",
    accentGradient: ["#23488a", "#162442"],
  },
  {
    id: "hero-02",
    index: "02",
    label: "STUDIO // 02",
    caption: "Drop /public/images/hero-2.jpg",
    // imageSrc: '/images/hero-2.jpg',
    alt: "Autridge B. Morris — creative work frame 02",
    accentGradient: ["#583082", "#1f1c3d"],
  },
  {
    id: "hero-03",
    index: "03",
    label: "SYSTEMS // 03",
    caption: "Drop /public/images/hero-3.jpg",
    // imageSrc: '/images/hero-3.jpg',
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
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "nd1-project",
    index: "01",
    title: "ND1 PROJECT",
    track: "Graphics",
    year: "[YEAR]",
    hook: "[PLACEHOLDER — Paste exact 1-line hook from Behance ND1 PROJECT into src/data/content.ts]",
    shortDescription:
      "Flagship visual identity case study from my Behance portfolio. Structured on the exact ND1 section rhythm—ready to receive your exported Behance imagery and text from /content/behance/.",
    tags: ["Visual Identity", "Logo System", "Art Direction"],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "[VERIFY TOOLS]"],
    accentGradient: ["#1f3a6e", "#56337a"],
    // Uncomment once exported image is placed in public/behance/nd1-cover.webp
    // coverImage: '/behance/nd1-cover.webp',
    rightsStatus: "[PLACEHOLDER]",
    externalUrl: "https://www.behance.net/gallery/259077491/ND1-PROJECT",
    graphics: {
      brief:
        "[PLACEHOLDER — Paste the ND1 PROJECT brief from Behance. Describe the client/project challenge, audience, and core visual problem in 2–3 crisp sentences.]",
      concept:
        "[PLACEHOLDER — Paste the core visual concept, mark geometry rationale, and grid or motif system observed in ND1.]",
      process:
        "[PLACEHOLDER — Summarize sketches, typographic exploration, color testing, and iteration milestones from the Behance case study.]",
      outcome:
        "[PLACEHOLDER — State the concrete deliverables shipped and any real outcome you can verify. Do not add unverified metrics.]",
      palette: [
        {
          name: "Primary Deep [SAMPLE]",
          hex: "#1C315E",
          role: "Backdrop / Primary Surface",
        },
        {
          name: "Secondary Plum [SAMPLE]",
          hex: "#3E2257",
          role: "Depth / Gradient Blend",
        },
        {
          name: "Signal Accent [SAMPLE]",
          hex: "#82B1FF",
          role: "Mark Highlight / Active State",
        },
        {
          name: "Editorial Paper [SAMPLE]",
          hex: "#F4F6FA",
          role: "Light Surface / Knockouts",
        },
      ],
      typeSpecimen: {
        displayFont: "[VERIFY ND1 DISPLAY FONT] (Seeded: Plus Jakarta Sans)",
        bodyFont: "[VERIFY ND1 BODY FONT] (Seeded: Inter)",
        sampleLine: "ND1 — Grid discipline meets visual identity.",
        note: "Replace with the exact display and body typefaces used inside your ND1 Behance boards.",
      },
      deliverables: [
        {
          id: "nd1-mark",
          caption:
            "01 / Primary Mark & Construction Grid — Drop /public/behance/nd1-01.webp",
          kind: "Logo",
          placeholderNote: "Export primary mark board from Behance ND1 PROJECT",
          aspect: "16/10",
        },
        {
          id: "nd1-system",
          caption:
            "02 / Typography & Color System — Drop /public/behance/nd1-02.webp",
          kind: "Identity Sheet",
          placeholderNote:
            "Export identity rules & type hierarchy sheet from Behance",
          aspect: "4/3",
        },
        {
          id: "nd1-application",
          caption:
            "03 / Real-World Application & Mockup — Drop /public/behance/nd1-03.webp",
          kind: "Mockup",
          placeholderNote:
            "Export application / poster / collateral mockups from Behance",
          aspect: "16/10",
        },
      ],
      credits: [
        "Design & Direction: Autridge B. Morris",
        "Client / Collaborators: [PASTE EXACT BEHANCE CREDITS — CONFIRM RIGHTS]",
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
    slug: "monrovia-art-project",
    index: "03",
    title: "Monrovia Art Project (MAP)",
    track: "Graphics",
    year: "2026",
    hook: "Brand identity architecture and launch visual system positioning a citywide public art movement in Liberia.",
    shortDescription:
      "Visual identity package, color and typography systems, brand guidelines mini book, sponsorship deck, and campaign collateral for the Monrovia Art Project. [CONFIRM RIGHTS before publishing client visuals.]",
    tags: ["Brand Identity", "Guidelines", "Campaign Design"],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    accentGradient: ["#4f2f20", "#233657"],
    rightsStatus: "[CONFIRM RIGHTS]",
    graphics: {
      brief:
        "Position the Monrovia Art Project as a credible cultural institution ahead of physical mural implementation—requiring cohesive identity, sponsor-ready materials, and repeatable social templates.",
      concept:
        "[CONFIRM RIGHTS & ADD VISUAL RATIONALE — Summarize the logo structure, cultural references, and color hierarchy developed for MAP.]",
      process:
        "Structured as a focused 14-day identity sprint (primary/secondary marks, HEX/RGB/CMYK palette, typography rules, 10–15 page mini brand book) followed by launch campaign graphics, sponsor flyers, and media kit templates.",
      outcome:
        "[CONFIRM RIGHTS — Add launch status or approved deliverables summary once cleared with project stakeholders.]",
      palette: [
        {
          name: "Terracotta Ink [REPLACE]",
          hex: "#9E4B2E",
          role: "Cultural Accent",
        },
        {
          name: "Deep Slate [REPLACE]",
          hex: "#1B2536",
          role: "Institutional Base",
        },
        {
          name: "Warm Sand [REPLACE]",
          hex: "#E4C590",
          role: "Secondary Highlight",
        },
        {
          name: "Chalk White [REPLACE]",
          hex: "#F6F4EF",
          role: "Editorial Background",
        },
      ],
      typeSpecimen: {
        displayFont: "[INSERT MAP HEADING FONT]",
        bodyFont: "[INSERT MAP BODY FONT]",
        sampleLine: "Monrovia Art Project — Public culture, built to last.",
        note: "Update with the exact heading, body, and digital fonts defined in the MAP Brand Guidelines.",
      },
      deliverables: [
        {
          id: "map-identity",
          caption:
            "01 / Primary, Secondary & Icon Mark System [CONFIRM RIGHTS]",
          kind: "Logo",
          placeholderNote:
            "Drop approved MAP logo sheet in /public/behance/map-01.webp",
          aspect: "16/10",
        },
        {
          id: "map-book",
          caption:
            "02 / Brand Guidelines Mini Book & Campaign Posters [CONFIRM RIGHTS]",
          kind: "Brand Guidelines",
          placeholderNote:
            "Drop approved guidelines spreads in /public/behance/map-02.webp",
          aspect: "4/3",
        },
      ],
      credits: [
        "Graphic & Brand Design: Autridge B. Morris",
        "Organization: Monrovia Art Project [CONFIRM RIGHTS & CREDITS]",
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
    slug: "brand-identity-archive",
    index: "05",
    title: "[PROJECT TITLE: Behance Identity #2]",
    track: "Graphics",
    year: "[YEAR]",
    hook: "[PLACEHOLDER — Add a second Behance logo, poster, or visual identity case study from behance.net/autridgemorris.]",
    shortDescription:
      "Additional Graphics-track slot wired into the ND1 case-study template so your portfolio balances branding depth alongside engineering work.",
    tags: ["Logo Design", "Poster", "Visual System"],
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    accentGradient: ["#3a204a", "#1b3557"],
    rightsStatus: "[PLACEHOLDER]",
    externalUrl: "https://www.behance.net/autridgemorris",
    graphics: {
      brief: "[PLACEHOLDER — Paste project brief from Behance.]",
      concept: "[PLACEHOLDER — Paste design direction and mark concept.]",
      process: "[PLACEHOLDER — Paste process notes.]",
      outcome: "[PLACEHOLDER — Paste deliverables and outcome.]",
      palette: [
        { name: "Swatch 01 [SAMPLE]", hex: "#23293A", role: "Base" },
        { name: "Swatch 02 [SAMPLE]", hex: "#6F8DE8", role: "Accent" },
        { name: "Swatch 03 [SAMPLE]", hex: "#ECEFF5", role: "Surface" },
      ],
      typeSpecimen: {
        displayFont: "[FONT NAME]",
        bodyFont: "[FONT NAME]",
        sampleLine: "[SAMPLE SPECIMEN LINE]",
        note: "Update once exported from Behance.",
      },
      deliverables: [
        {
          id: "g2-board",
          caption:
            "01 / Primary Presentation Board — Drop /public/behance/project-05.webp",
          kind: "Poster",
          placeholderNote: "Export board from Behance profile",
          aspect: "4/3",
        },
      ],
      credits: ["Design: Autridge B. Morris", "Client: [CONFIRM RIGHTS]"],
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
    id: "current-independent",
    dateTime: "2026-01",
    displayDate: "2026 — Present",
    title: "Independent Backend Engineer & Graphic Designer",
    organization: "Independent Practice · [ADD CURRENT EMPLOYER IF APPLICABLE]",
    location: "Kigali, Rwanda · Remote",
    track: "Hybrid",
    summary:
      "Building NestJS, Node.js, and Java backend systems alongside brand identities, visual systems, and web platforms for organizations and cultural initiatives.",
    highlights: [
      "Brand identity sprint & collateral system for Monrovia Art Project [CONFIRM RIGHTS]",
      "Web engineering & migration work for NWA Second Stage Transition [CONFIRM RIGHTS]",
      "Ongoing dual-track practice uniting visual craft with backend engineering",
    ],
    inProgress: true,
  },
  {
    id: "ulk-kigali",
    dateTime: "2023-05",
    displayDate: "2023 — [EXPECTED GRADUATION YEAR]",
    title: "[DEGREE / PROGRAM NAME — VERIFY]",
    organization: "Kigali Independent University (ULK)",
    location: "Kigali, Rwanda",
    track: "Education",
    summary:
      "Transferred higher-education studies to Kigali Independent University (ULK) in Kigali, Rwanda to continue academic growth in a focused environment.",
    highlights: [
      "Admitted May 2023 — update exact degree title, coursework, and graduation status in content.ts",
    ],
  },
  {
    id: "behance-design-practice",
    dateTime: "2023-01",
    displayDate: "[START YEAR] — Present",
    title: "Graphic Designer — Branding, Logos & Visual Systems",
    organization: "Behance Portfolio (behance.net/autridgemorris)",
    location: "Monrovia & Kigali",
    track: "Graphics",
    summary:
      "Designing logos, visual identities, website layouts, and marketing collateral—anchored by flagship studies such as ND1 PROJECT.",
    highlights: [
      "Published ND1 PROJECT and identity systems on Behance",
      "Website layouts, logos, and campaign collateral for community and commercial clients",
    ],
  },
  {
    id: "alx-cohort",
    dateTime: "2022-08",
    displayDate: "Aug 2022",
    title: "ALX Cohort Participant",
    organization: "ALX (August 2022 Cohort)",
    location: "Monrovia, Liberia",
    track: "Education",
    summary:
      "Completed cohort foundations and collaborative engineering/leadership training as part of the ALX August 2022 cohort in Monrovia.",
    highlights: [
      "Update exact ALX track completion date or certificate details in content.ts",
    ],
  },
  {
    id: "placeholder-role",
    dateTime: "2021-01",
    displayDate: "[YYYY — YYYY]",
    title: "[PLACEHOLDER: Earlier Role / Milestone]",
    organization: "[EMPLOYER OR INSTITUTION]",
    location: "[CITY, COUNTRY]",
    track: "Programming",
    summary:
      "[PLACEHOLDER — Add any earlier engineering role, freelance milestone, or Cyprus university dates you want shown chronologically.]",
    highlights: ["Remove or edit this entry in src/data/content.ts"],
    isPlaceholder: true,
  },
];

export const ABOUT_COPY = {
  headline: "Two crafts, one system of thought.",
  lead: "I am Autridge B. Morris—a graphic designer who engineers, and a backend engineer who designs. Originally from Monrovia, Liberia and based in Kigali, Rwanda, I work across brand identity and server-side architecture.",
  paragraphs: [
    "Most teams treat visual design and backend engineering as opposite ends of a hallway. In practice, both are exercises in structure: defining clear primitives, enforcing constraints, and removing noise until only what works remains.",
    "On the engineering side, my deepest strength is backend architecture—NestJS, Node.js, Express, and Java—paired with fluent TypeScript and JavaScript across full-stack React builds. On the design side, I build logos, visual identities, posters, and brand guidelines meant to survive real production.",
    "[PLACEHOLDER — Paste your exact Behance bio or add personal background notes in src/data/content.ts once exported.]",
  ],
};
