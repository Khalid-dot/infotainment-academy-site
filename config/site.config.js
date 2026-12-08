/**
 * ============================================================================
 * Infotainment Academy — MASTER ELEMENT CONTROL FILE (Single Source of Truth)
 * ============================================================================
 * Parent Company Website for Infotainment Academy.
 * Edit this single file to update ANY content, image path, service, portfolio
 * item, insight article, FAQ, contact detail, child product link, or theme color.
 * ============================================================================
 */

window.IA_CONFIG = {
  /* --------------------------------------------------------------------------
   * 1. BRAND & GLOBAL SETTINGS
   * ------------------------------------------------------------------------ */
  brand: {
    name: "Infotainment Academy",
    shortName: "IA",
    tagline: "Unreal Engine Game Development Team in Pakistan",
    location: "Lahore, Pakistan",
    email: "support@infotainmentacademy.live",
    childProductName: "GameCode",
    childProductUrl: "https://gamecode-site.vercel.app",
    copyright: "© 2026 Infotainment Academy. All rights reserved.",
  },

  /* --------------------------------------------------------------------------
   * 2. THEME OVERRIDES (Warm Sunlit AAA Studio Editorial Palette)
   * ------------------------------------------------------------------------ */
  theme: {
    accent: "#c85a2a",         // Studio terracotta ember
    accentBright: "#e06b38",   // Warm highlight accent
    accentDark: "#a2431b",     // High-contrast hover accent
    ink: "#191714",            // Warm espresso-obsidian ink
    muted: "#5e5850",          // Editorial warm muted text
    surface: "#ffffff",        // Pure white card surface
    canvas: "#faf8f4",         // Warm alabaster studio canvas
    line: "#e6dfd4",           // Warm stone hairlines
    darkPanel: "#1f1c18",      // Deep warm charcoal contrast panel
  },

  /* --------------------------------------------------------------------------
   * 3. STICKY NAVIGATION BAR (TASKBAR)
   * ------------------------------------------------------------------------ */
  navigation: {
    links: [
      { label: "Ways to Build", href: "#ways-to-build" },
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Why Us", href: "#why-us" },
      { label: "Insights", href: "#insights" },
      { label: "FAQ", href: "#faq" },
    ],
    secondaryAction: {
      label: "GameCode",
      href: "https://gamecode-site.vercel.app",
      newWindow: true,
    },
    primaryAction: {
      label: "Let's Talk",
      href: "#contact",
    },
  },

  /* --------------------------------------------------------------------------
   * 4. HERO SECTION (Editorial Studio Visual + Metrics Ribbon)
   * ------------------------------------------------------------------------ */
  hero: {
    eyebrow: "In Collaboration with 2 AA Studios · Lahore, Pakistan",
    headlineTop: "Unreal Engine PC game development,",
    typedPhrases: [
      "built in Pakistan for global studios.",
      "plugged straight into your pipeline.",
      "starting from ready UE5 codebases.",
    ],
    subheadline:
      "A dedicated Unreal Engine 5 team that plugs into your pipeline, starts from ready code, and delivers to your brief—with weekly playable builds and clean IP handoff.",
    primaryCta: {
      label: "Book a Pilot Call",
      href: "#contact",
    },
    secondaryCta: {
      label: "See Our Work",
      href: "#portfolio",
    },
    highlights: [
      { label: "Engine Focus", value: "Unreal Engine 5 (PC)" },
      { label: "Team Model", value: "4–5 Dedicated Devs" },
      { label: "Starting Risk", value: "4–6 Week Paid Pilot" },
      { label: "Collaboration", value: "Europe & US Overlap" },
    ],
    visual: {
      image: "assets/hero-studio.jpg",
      alt: "Infotainment Academy Unreal Engine 5 PC game studio workstation",
      captionTag: "Lahore Studio · UTC+5",
      captionTitle: "Engineering, Technical Art & QA in one Unreal squad",
      overlayMetrics: [
        { value: "3", label: "Ready UE5 Codebases" },
        { value: "4–5", label: "Devs per Squad" },
        { value: "4–6 wk", label: "Fixed-Scope Pilot" },
      ],
    },
  },

  /* --------------------------------------------------------------------------
   * 5. WAYS TO BUILD (3 TRACKS: PILOT, CO-DEV TEAM, AND GAMECODE DIY)
   * ------------------------------------------------------------------------ */
  waysToWork: {
    eyebrow: "Ways to Build",
    title: "Three ways to build with Infotainment Academy.",
    subtitle:
      "Start small with a fixed-scope pilot, embed a full Unreal Engine co-development team, or build directly inside your own repository with GameCode.",
    tracks: [
      {
        badge: "Start Small",
        name: "Paid Pilot (4–6 Weeks)",
        description:
          "Test our Unreal team on one real task from your backlog and judge us strictly on the playable PC result. Fixed scope, weekly builds, and full IP ownership.",
        bullets: [
          "One clear Unreal task with fixed scope",
          "Playable PC build delivered in 4–6 weeks",
          "Weekly builds & producer progress reports",
          "You keep all source and assets",
        ],
        ctaLabel: "Book a Pilot Call",
        ctaHref: "#contact",
        newWindow: false,
        variant: "secondary",
      },
      {
        badge: "Build It For Me",
        name: "Dedicated Co-Development Team",
        description:
          "Embed a cohesive squad of 4–5 Unreal Engine developers—gameplay engineering, technical art, and QA—directly into your repository and sprint calendar.",
        bullets: [
          "Works inside your repo & coding standards",
          "Starts faster from ready Shooter or RPG code",
          "Daily overlap with Europe & US studio hours",
          "Scales smoothly with your milestones",
        ],
        ctaLabel: "Hire a Co-Dev Team",
        ctaHref: "#contact",
        newWindow: false,
        variant: "primary",
      },
      {
        badge: "Build It Yourself",
        name: "GameCode Platform",
        description:
          "Have an internal team or want to build hands-on? Launch GameCode—our child product built as a multi-agent C++ and C# game development platform for Unity and Unreal.",
        bullets: [
          "Dedicated multi-agent game studio workflow",
          "Built specifically for Unity (C#) & Unreal (C++)",
          "Keep full local control of your game codebase",
          "Opens the dedicated GameCode product portal",
        ],
        ctaLabel: "Launch GameCode",
        ctaHref: "https://gamecode-site.vercel.app",
        newWindow: true,
        variant: "accent",
        featured: true,
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 6. OUR SERVICES (4 CORE CAPABILITIES)
   * ------------------------------------------------------------------------ */
  servicesSection: {
    eyebrow: "Our Services",
    title: "Unreal Engine work for PC games, delivered by one cohesive team.",
    subtitle:
      "Engineering, technical art, and QA sit under one roof so your build stays coherent and performant under real production deadlines.",
    note: "Also available on request: AR/VR, apps and web, and architectural visualization.",
    items: [
      {
        tag: "Code",
        code: "01",
        name: "Unreal Gameplay Engineering",
        description:
          "C++ and Blueprint gameplay systems for PC games, architected strictly to your design docs, replication requirements, and studio coding standards.",
        points: [
          "Modular C++ & Blueprint architecture",
          "Combat, traversal, AI & inventory systems",
          "Clean integration with your existing repository",
        ],
      },
      {
        tag: "Team",
        code: "02",
        name: "Co-development Teams",
        description:
          "A dedicated squad of 4–5 Unreal developers who already work together, plugging straight into your pipeline, sprint calendar, and milestone reviews.",
        points: [
          "Zero onboarding friction or fragmented freelancers",
          "Direct producer point of contact in your hours",
          "Flexible milestone-aligned capacity scaling",
        ],
      },
      {
        tag: "Look",
        code: "03",
        name: "Technical Art",
        description:
          "Environments, shaders, materials, and lighting engineered specifically to hold visual quality while respecting frame budgets in Unreal Engine 5.",
        points: [
          "Lumen & Nanite production workflows",
          "Material pipelines & environment optimization",
          "Art-to-engineering handoff without bottlenecks",
        ],
      },
      {
        tag: "Polish",
        code: "04",
        name: "QA and Optimization",
        description:
          "Systematic testing, CPU/GPU profiling, and memory optimization so your PC build runs smoothly on the hardware real players own.",
        points: [
          "Frame-time & draw-call profiling early in production",
          "Regression verification across target PC specs",
          "Stable, ship-ready builds every sprint",
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 7. IMPACT & 4-STEP STUDIO PROCESS
   * ------------------------------------------------------------------------ */
  processSection: {
    eyebrow: "How We Work",
    title: "Four steps from brief to playable build.",
    subtitle:
      "The exact same disciplined process powers a four-week paid pilot and a multi-quarter co-development partnership.",
    stats: [
      { value: "2 AA", label: "Studio Collaborations", detail: "Proven alongside global production teams" },
      { value: "3", label: "Ready UE5 Codebases", detail: "Shogun demo, Shooter & RPG foundations" },
      { value: "4–5", label: "Developers per Squad", detail: "Cohesive gameplay, tech art & QA pods" },
      { value: "100%", label: "Clean IP Handoff", detail: "Full source, assets & documentation" },
    ],
    steps: [
      {
        number: "01",
        title: "Scope",
        summary:
          "We read your brief, agree on one clear production goal, and lock the budget and timeline before a single sprint begins.",
        tag: "Alignment",
      },
      {
        number: "02",
        title: "Onboard",
        summary:
          "Our Unreal team joins your repository, task tracker, and communication channels—adopting your coding and art standards.",
        tag: "Integration",
      },
      {
        number: "03",
        title: "Build",
        summary:
          "We execute in focused weekly sprints with a playable PC build and an honest progress report delivered every week.",
        tag: "Weekly Builds",
      },
      {
        number: "04",
        title: "Deliver",
        summary:
          "You receive the finished feature or milestone, clean source code, and complete technical documentation with full IP handoff.",
        tag: "IP Handoff",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 8. PORTFOLIO — OUR GAME & READY CODEBASES (WITH GENERATED GAME ART)
   * ------------------------------------------------------------------------ */
  portfolioSection: {
    eyebrow: "Our Work",
    title: "Our flagship game demo and production-ready codebases.",
    subtitle:
      "Shogun—our own Unreal Engine 5 PC game—alongside modular shooter and RPG codebases your studio can start from immediately.",
    filters: [
      { id: "all", label: "All Work (3)" },
      { id: "demo", label: "Game Demo" },
      { id: "codebase", label: "Ready Codebases" },
    ],
    projects: [
      {
        id: "shogun",
        category: "demo",
        categoryLabel: "Game Demo",
        engine: "UE5 · PC",
        title: "Shogun",
        image: "assets/portfolio-shogun.jpg",
        imageAlt: "Shogun Unreal Engine 5 feudal Japanese courtyard key art",
        summary:
          "Our own Unreal Engine 5 PC game built in-house to push melee combat feel, environment fidelity, lighting, and PC performance budgets.",
        highlights: [
          "Built end-to-end in Unreal Engine 5",
          "Showcases in-house gameplay, tech art & optimization craft",
          "Demonstrates our studio quality bar before you commit",
        ],
        status: "In-House Playable Demo",
      },
      {
        id: "shooter",
        category: "codebase",
        categoryLabel: "Ready Codebase",
        engine: "UE5 · C++ & BP",
        title: "Shooter Codebase",
        image: "assets/portfolio-shooter.jpg",
        imageAlt: "Unreal Engine 5 tactical shooter hangar environment art",
        summary:
          "A clean Unreal Engine 5 shooter foundation with core weapon handling, character locomotion, hit registration, and combat loops already built.",
        highlights: [
          "Core gameplay & combat architecture ready on day one",
          "Eliminates months of boilerplate setup",
          "Ready to adapt directly to your game brief",
        ],
        status: "Ready to Adapt",
      },
      {
        id: "rpg",
        category: "codebase",
        categoryLabel: "Ready Codebase",
        engine: "UE5 · C++ & BP",
        title: "RPG Codebase",
        image: "assets/portfolio-rpg.jpg",
        imageAlt: "Unreal Engine 5 open-world RPG highland citadel key art",
        summary:
          "A modular Unreal Engine 5 RPG codebase engineered for quests, progression, inventory, and world systems—ready to shape around your universe.",
        highlights: [
          "Data-driven character, quest & item architecture",
          "Built for clean expansion by co-dev teams",
          "Ready to customize around your mechanics",
        ],
        status: "Ready to Adapt",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 9. WHY INFOTAINMENT ACADEMY (STUDIO ADVANTAGE & MISSION)
   * ------------------------------------------------------------------------ */
  whyUsSection: {
    eyebrow: "Why Infotainment Academy",
    title: "Built around how real game studios actually ship.",
    subtitle:
      "A Lahore-based Unreal Engine studio that works in your tools, overlaps your hours, and measures progress in playable builds—not slide decks.",
    pillars: [
      {
        audience: "For Studios",
        title: "Unreal capacity without a long hiring cycle",
        description:
          "Plug in a team that already collaborates daily, starts from proven codebases, and scales cleanly with your milestone schedule.",
        bullets: [
          "Starts from ready code, not an empty project",
          "Works inside your tools and sprint rhythm",
          "Scales up or down with your production milestones",
        ],
      },
      {
        audience: "For Craft",
        title: "Engineering, art, and QA in one coherent squad",
        description:
          "No throwing assets over a wall. Our gameplay engineers, technical artists, and QA specialists solve performance and feel together.",
        bullets: [
          "Dedicated Unreal Engine 5 specialists",
          "Playable builds every week, never just slides",
          "Performance budgets set early and protected",
        ],
      },
      {
        audience: "For Producers",
        title: "Clear scope, honest reporting, clean IP",
        description:
          "Work with a single accountable point of contact who communicates clearly during your working hours and flags risks early.",
        bullets: [
          "Time-zone overlap with Europe and the US",
          "Transparent scope and weekly status updates",
          "Clear source, asset, and IP handoff",
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 10. CHILD PRODUCT SPOTLIGHT — GAMECODE (OPENS IN SEPARATE WINDOW)
   * ------------------------------------------------------------------------ */
  productSpotlight: {
    eyebrow: "From Infotainment Academy Labs",
    badge: "Child Product · Build It Yourself",
    name: "GameCode",
    headline: "Meet GameCode — our Game Development as a Service platform.",
    description:
      "Alongside our hands-on Unreal Engine co-development studio, Infotainment Academy builds GameCode: a dedicated multi-agent C++ and C# platform for Unity and Unreal developers who want to build directly in their own repos.",
    highlights: [
      "Created by our game engineers for Unity (C#) & Unreal (C++) workflows",
      "Specialized planning, architecture, coding, QA & docs agents",
      "Opens in its own product website with full details and plans",
    ],
    ctaLabel: "Open GameCode in New Window",
    ctaHref: "https://gamecode-site.vercel.app",
    newWindow: true,
  },

  /* --------------------------------------------------------------------------
   * 11. NEWS & INSIGHTS
   * ------------------------------------------------------------------------ */
  insightsSection: {
    eyebrow: "News & Insights",
    title: "In the headline",
    subtitle:
      "Perspectives from our Unreal Engine team on production pipelines, engine migration, and cross-border studio collaboration.",
    articles: [
      {
        date: "2026-10-01",
        author: "Infotainment Academy Team",
        tag: "Unreal Engine 5",
        title: "Why studios are moving to Unreal 5",
        excerpt:
          "Lumen, Nanite, and a mature toolchain changed what a small PC team can ship. Here is what that means for studios planning their next game.",
        body:
          "Unreal Engine 5 removes traditional bottlenecks between environment art and engineering. With Nanite virtualized geometry and Lumen real-time global illumination, lean co-development teams can iterate directly on lighting and scale without waiting on overnight lightmass bakes—provided frame-time budgets and profiling stay disciplined from milestone one.",
      },
      {
        date: "2026-09-15",
        author: "Infotainment Academy Team",
        tag: "Co-Development",
        title: "Working with a Pakistan-based Unreal team",
        excerpt:
          "Time zones, communication, and IP: what to expect when you add an Unreal team in Lahore to your production.",
        body:
          "Successful remote co-development comes down to cadence and transparency. Our Lahore studio structures daily overlap windows with European and US teams, commits directly into client repositories under strict coding guidelines, and begins most engagements with a 4–6 week fixed-scope paid pilot so producers can validate quality before scaling.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 12. FREQUENTLY ASKED QUESTIONS
   * ------------------------------------------------------------------------ */
  faqSection: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    subtitle: "Quick answers on pilots, co-development, IP ownership, and working with our team.",
    items: [
      {
        question: "How does the 4–6 week paid pilot work?",
        answer:
          "You choose one real Unreal Engine task from your backlog—such as a gameplay mechanic, prototype slice, or optimization pass. We agree on fixed scope and timeline upfront, ship weekly playable builds, and hand over all source and assets at the end.",
      },
      {
        question: "Who owns the source code and IP?",
        answer:
          "You do. Every engagement includes a clean IP and asset handoff with full source code and technical documentation delivered directly into your repository.",
      },
      {
        question: "How do you handle time zones with European and US studios?",
        answer:
          "Our Lahore team maintains dedicated working-hour overlap with European and US producers, giving you a single point of contact for standups, build reviews, and sprint planning.",
      },
      {
        question: "Can we start from your ready Shooter or RPG codebases?",
        answer:
          "Yes. Both our Unreal Engine 5 Shooter and RPG codebases are designed to give your project a head start so we spend sprint time on what makes your game unique rather than rebuilding boilerplate.",
      },
      {
        question: "How is GameCode related to Infotainment Academy?",
        answer:
          "Infotainment Academy is the parent studio providing Unreal Engine PC game co-development, technical art, and QA. GameCode is our dedicated child product for teams who prefer a Build-It-Yourself multi-agent workflow, hosted on its own website.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 13. CONTACT / PROJECT BRIEF SECTION
   * ------------------------------------------------------------------------ */
  contactSection: {
    eyebrow: "Get in Touch",
    title: "Tell us about your game.",
    subtitle:
      "Share your brief, your engine version, and your timeline. Our team in Lahore will reply within one business day.",
    email: "support@infotainmentacademy.live",
    location: "Lahore, Pakistan",
    responsePromise: "Response within 1 business day",
    engagementOptions: [
      "Start with a paid pilot (4–6 weeks)",
      "Co-development team (4–5 developers)",
      "Technical art or QA & optimization",
      "General question",
    ],
  },

  /* --------------------------------------------------------------------------
   * 14. FINAL CTA BANNER
   * ------------------------------------------------------------------------ */
  cta: {
    title: "Have an Unreal task for us?",
    subtitle:
      "Start with a paid pilot: one real task, 4–6 weeks, fixed scope, and weekly playable builds—or launch GameCode to build it yourself.",
    primaryLabel: "Let's Talk",
    primaryHref: "#contact",
    secondaryLabel: "Open GameCode Website",
    secondaryHref: "https://gamecode-site.vercel.app",
    secondaryNewWindow: true,
  },

  /* --------------------------------------------------------------------------
   * 15. FOOTER
   * ------------------------------------------------------------------------ */
  footer: {
    statement:
      "Unreal Engine PC game development for global studios. Based in Lahore, Pakistan.",
    columns: [
      {
        title: "Company",
        links: [
          { label: "Home", href: "#hero" },
          { label: "Ways to Build", href: "#ways-to-build" },
          { label: "Services", href: "#services" },
          { label: "Portfolio", href: "#portfolio" },
          { label: "Why Us", href: "#why-us" },
          { label: "Contact", href: "#contact" },
        ],
      },
      {
        title: "Work",
        links: [
          { label: "Unreal Gameplay Engineering", href: "#services" },
          { label: "Co-development Teams", href: "#services" },
          { label: "Technical Art", href: "#services" },
          { label: "QA and Optimization", href: "#services" },
        ],
      },
      {
        title: "Products & Ecosystem",
        links: [
          { label: "GameCode (Build It Yourself)", href: "https://gamecode-site.vercel.app", newWindow: true },
          { label: "Paid Pilot (4–6 Weeks)", href: "#ways-to-build" },
          { label: "Shogun UE5 Demo", href: "#portfolio" },
          { label: "Ready UE5 Codebases", href: "#portfolio" },
        ],
      },
    ],
    socials: [
      { label: "LinkedIn", href: "https://infotainment-academy-website.vercel.app/#contact" },
      { label: "Instagram", href: "https://infotainment-academy-website.vercel.app/#contact" },
      { label: "Facebook", href: "https://infotainment-academy-website.vercel.app/#contact" },
    ],
  },
};
