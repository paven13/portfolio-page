export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  outcome: string;
  description: string;
  techTags: string[];
  githubUrl: string;
  liveUrl?: string;
  statusBadge: string;
  keyFeature: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  durationEstimate: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: string }[];
}

export interface SiteContent {
  personal: {
    name: string;
    monogram: string;
    role: string;
    tagline: string;
    subline: string;
    availability: string;
    isAvailable: boolean;
    // Discovered from GitHub commits & academic records:
    email: string;
    // Optional contact details:
    phoneWhatsApp: string; // Marked placeholder
    location: string;
    college: string;
    educationDegree: string;
    resumePath: string; // Marked placeholder
    photoPath: string | null; // Set to null to use initials avatar "KS"
    socialLinks: {
      github: string;
      linkedin: string;
      blog: string;
      instagram: string;
    };
  };
  navigation: NavLink[];
  hero: {
    badge: string;
    headline: {
      lead: string;
      highlight: string;
      tail: string;
    };
    subheadline: string;
    ctaPrimary: {
      label: string;
      href: string;
    };
    ctaSecondary: {
      label: string;
      href: string;
    };
    trustPoints: { label: string; detail: string }[];
  };
  services: {
    sectionBadge: string;
    sectionTitle: string;
    sectionSubtitle: string;
    items: ServiceItem[];
  };
  projects: {
    sectionBadge: string;
    sectionTitle: string;
    sectionSubtitle: string;
    items: ProjectItem[];
  };
  process: {
    sectionBadge: string;
    sectionTitle: string;
    sectionSubtitle: string;
    steps: ProcessStep[];
  };
  about: {
    sectionBadge: string;
    sectionTitle: string;
    bioParagraphs: string[];
    values: { title: string; desc: string }[];
    skillsGrid: SkillCategory[];
    certificationsNotice: string;
  };
  contact: {
    sectionBadge: string;
    sectionTitle: string;
    sectionSubtitle: string;
    formspreeEndpoint: string; // Formspree URL or placeholder
    projectTypes: string[];
    availabilityNote: string;
  };
  footer: {
    statement: string;
    copyrightText: string;
  };
}

export const CONTENT: SiteContent = {
  personal: {
    name: "Keshika K S",
    monogram: "KS",
    role: "Freelance Website Developer",
    tagline: "I build fast, modern websites that help small businesses and startups turn visitors into paying clients.",
    subline: "Second-year IT student with a sharp engineering discipline. Direct communication, clean modern UI, and zero corporate bloat.",
    availability: "Available for new freelance projects",
    isAvailable: true,

    // Details populated from verified GitHub repository commits:
    // Email: keshikaks.25it@kongu.edu
    // TODO: [EMAIL] Replace with personal custom domain email or preferred client inbox if different
    email: "keshikaks.25it@kongu.edu",

    // TODO: [OPTIONAL] Add WhatsApp/phone number if you wish to offer instant messaging to prospective clients
    phoneWhatsApp: "+91 (TODO: Add WhatsApp/Phone)",

    // Verified: Kongu Engineering College is located in Perundurai / Erode, Tamil Nadu, India
    location: "Erode, Tamil Nadu, India (Available worldwide / remote)",

    // Verified: B.Tech Information Technology, 2nd Year at Kongu Engineering College
    college: "Kongu Engineering College",
    educationDegree: "B.Tech Information Technology (2nd Year)",

    // TODO: [PATH OR 'skip'] Set to local or hosted PDF path (e.g. '/resume.pdf') or keep empty to skip
    resumePath: "",

    // Set to null to render the sleek architectural 'KS' initials avatar
    // TODO: [PATH OR 'none'] Provide image path if you want a profile photo (e.g. '/photo.jpg')
    photoPath: null,

    socialLinks: {
      github: "https://github.com/keshikaks",
      linkedin: "https://www.linkedin.com/in/keshika-k-s-06b9b93a9/",
      blog: "https://kesh0608.blogspot.com/",
      instagram: "https://www.instagram.com/herthoughtsbykesh/",
    },
  },

  navigation: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    badge: "Available for freelance projects",
    headline: {
      lead: "I build fast, modern websites that",
      highlight: "get you clients.",
      tail: "",
    },
    subheadline:
      "High-performance business sites, conversion-focused landing pages, and custom web applications for small businesses, founders, and creators. Clean code, mobile-first design, delivered on schedule.",
    ctaPrimary: {
      label: "Hire me / Start a project",
      href: "#contact",
    },
    ctaSecondary: {
      label: "View my work",
      href: "#work",
    },
    trustPoints: [
      { label: "100% Transparent", detail: "Honest student pricing & direct updates" },
      { label: "Performance First", detail: "Sub-second load times & 90+ Lighthouse" },
      { label: "Modern Stack", detail: "React, Next.js, TypeScript & Tailwind" },
    ],
  },

  services: {
    sectionBadge: "What I Build",
    sectionTitle: "Web development tailored for growth",
    sectionSubtitle: "Whether launching a new venture or upgrading an outdated site, I deliver clean, responsive web solutions that establish trust instantly.",
    items: [
      {
        id: "business-sites",
        title: "Business Websites",
        badge: "Most Popular",
        description:
          "Professional multi-page websites that build immediate authority for local businesses, service providers, and agencies.",
        deliverables: [
          "Responsive, mobile-optimized layouts",
          "SEO fundamentals & metadata setup",
          "Contact form & Google Maps integration",
          "Fast hosting & domain configuration",
        ],
        idealFor: "Local businesses, consultants, agencies & professional services",
      },
      {
        id: "landing-pages",
        title: "High-Converting Landing Pages",
        badge: "Fast Turnaround",
        description:
          "Laser-focused, high-impact landing pages engineered to convert paid traffic and visitors into booked calls or newsletter subscribers.",
        deliverables: [
          "Above-the-fold value proposition design",
          "Frictionless lead capture & CTA routing",
          "Fast loading speeds to reduce bounce rates",
          "Social proof & feature highlight blocks",
        ],
        idealFor: "Product launches, startups, events & marketing campaigns",
      },
      {
        id: "portfolio-sites",
        title: "Portfolio & Personal Sites",
        badge: "Bespoke Design",
        description:
          "Distinctive portfolio websites for creators, developers, designers, and founders who want to stand out from generic templates.",
        deliverables: [
          "Unique typography and dark/light styling",
          "Dynamic project showcase & case studies",
          "Interactive resume & timeline components",
          "Content data architecture for easy updates",
        ],
        idealFor: "Freelancers, designers, developers & domain experts",
      },
      {
        id: "custom-web-apps",
        title: "Custom Web Applications",
        badge: "Full-Stack",
        description:
          "Interactive, dynamic frontend interfaces and functional web applications powered by robust backend APIs and databases.",
        deliverables: [
          "Authentication & role-based dashboard views",
          "REST API & AI model integrations (Gemini, Groq)",
          "Database modeling with PostgreSQL & Prisma",
          "State management & responsive user workflows",
        ],
        idealFor: "Early-stage MVPs, internal productivity tools & SaaS prototypes",
      },
    ],
  },

  projects: {
    sectionBadge: "Selected Work",
    sectionTitle: "Real code. Measurable results.",
    sectionSubtitle: "Every project represents genuine engineering—from compiler pipelines and AI integrations to full-stack healthcare platforms. No cookie-cutter templates.",
    items: [
      {
        id: "medbox",
        title: "MedBox (Medicine Memory)",
        outcome: "Caregiver-supervised healthcare platform with AI-assisted dose tracking",
        description:
          "A full-stack medicine management system featuring daily dosage schedules, low-stock alerts, and read-only family caregiver supervision. Integrated with Google Gemini for guided medication assistance and Prisma ORM for idempotent dose logging.",
        techTags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Gemini AI"],
        githubUrl: "https://github.com/keshikaks/MEDBOX-",
        statusBadge: "Full-Stack Web App",
        keyFeature: "Enforced server-side read-only caregiver security mode & AI chat assistant",
      },
      {
        id: "weathergpt",
        title: "WeatherGPT",
        outcome: "Intelligent weather forecasting and outdoor activity planning interface",
        description:
          "A modern weather intelligence web app pairing MET Norway meteorological data with Groq/Qwen LLM interpretation. Translates live forecast data into practical recommendations for runs, picnics, and city-by-city weather comparisons without fabricating facts.",
        techTags: ["React", "Vite", "TypeScript", "Python", "Flask", "MET Norway API", "Groq Qwen"],
        githubUrl: "https://github.com/keshikaks/WeatherGPT",
        statusBadge: "React + Python API",
        keyFeature: "Dual-city forecast comparison & factual LLM activity planning",
      },
      {
        id: "jocky",
        title: "JOCKY",
        outcome: "Domain-specific scripting language for digital forensic investigations",
        description:
          "A custom domain-specific language (DSL) built from scratch in Rust to simplify computer and network forensics. Features a full compiler pipeline: custom Lexer, recursive-descent Parser, Abstract Syntax Tree (AST), and Runtime for evidence extraction.",
        techTags: ["Rust", "Lexer", "Parser", "AST", "Runtime", "Systems Programming"],
        githubUrl: "https://github.com/keshikaks/JOCKY",
        statusBadge: "Systems / Compiler",
        keyFeature: "Reusable evidence variables & unified process, network, and file hashing operations",
      },
      {
        id: "mp3-audio-compressor",
        title: "MP3 Audio Compression System",
        outcome: "Terminal-based audio re-encoding engine with bitrate benchmarking",
        description:
          "A Python-based compression and analysis engine leveraging FFmpeg's libmp3lame encoder. Re-encodes audio across 96–320 kbps bitrates, computing exact compression ratios, storage savings, and providing side-by-side playback validation.",
        techTags: ["Python", "FFmpeg", "Audio Engineering", "Tkinter", "Unit Testing"],
        githubUrl: "https://github.com/keshikaks/MP3-Audio-Compressor",
        statusBadge: "Python Engine",
        keyFeature: "True mathematical bitrate measurement & non-destructive audio comparison",
      },
    ],
  },

  process: {
    sectionBadge: "How We Work",
    sectionTitle: "A transparent, 4-step build process",
    sectionSubtitle: "No jargon, no endless delays. You get clear milestones, preview links at each stage, and a website ready to launch on time.",
    steps: [
      {
        step: "01",
        title: "Discuss & Plan",
        tagline: "Aligning on goals & audience",
        description:
          "We talk through your business goals, target clients, required pages, and references. You receive a clear scope, timeline, and quote before any code is written.",
        durationEstimate: "Days 1–2",
      },
      {
        step: "02",
        title: "Wireframe & Design",
        tagline: "Structure & visual identity",
        description:
          "I draft the layout structure, copy hierarchy, typography, and color scheme. You review an interactive design concept to ensure it matches your vision.",
        durationEstimate: "Days 3–5",
      },
      {
        step: "03",
        title: "Build & Optimize",
        tagline: "Clean, accessible code",
        description:
          "I code the website using React, TypeScript, and modern CSS. Every page is checked for mobile responsiveness, 90+ Lighthouse speed scores, and WCAG AA contrast.",
        durationEstimate: "Days 6–10",
      },
      {
        step: "04",
        title: "Launch & Handoff",
        tagline: "Domain setup & handover",
        description:
          "We connect your custom domain, test contact forms, set up SSL security, and verify search engine indexing. I provide simple documentation so you can update text easily.",
        durationEstimate: "Day 11+",
      },
    ],
  },

  about: {
    sectionBadge: "About Me",
    sectionTitle: "A student mindset with professional standards",
    bioParagraphs: [
      "I am Keshika K S, a second-year Information Technology student at Kongu Engineering College. I started building software because I love taking complex problems—whether it's digital forensic analysis, audio encoding pipelines, or medicine adherence—and translating them into clean, functional tools.",
      "As a freelance web developer, I work with small businesses, startup founders, and independent creators who want a modern web presence without agency bureaucracy. Because I'm early in my career, I lead with honesty: no exaggerated claims, no fake awards, and no cookie-cutter templates.",
      "What you get instead is high-velocity execution, modern web architecture (React, TypeScript, Tailwind), fast turnaround times, and total dedication to making your project succeed.",
    ],
    values: [
      {
        title: "Direct Communication",
        desc: "You speak directly with the developer building your site. Regular async updates, quick responses, and no middleman.",
      },
      {
        title: "Speed & Performance",
        desc: "Bloated sites lose customers. I write lean semantic code with sub-second load times and zero unnecessary dependencies.",
      },
      {
        title: "Clean Ownership",
        desc: "You own 100% of your code, repository, and design assets from day one. No vendor lock-in.",
      },
    ],
    skillsGrid: [
      {
        category: "Frontend Development",
        skills: [
          { name: "React / Next.js" },
          { name: "TypeScript" },
          { name: "Tailwind CSS" },
          { name: "Semantic HTML5 / Accessible CSS3" },
          { name: "Responsive Mobile-First UI" },
          { name: "Vite & Modern Tooling" },
        ],
      },
      {
        category: "Backend & Systems",
        skills: [
          { name: "Python / Flask" },
          { name: "Rust (Compilers & DSLs)" },
          { name: "Java / Spring Boot" },
          { name: "PostgreSQL & Prisma ORM" },
          { name: "RESTful API Integration" },
        ],
      },
      {
        category: "Practices & Workflows",
        skills: [
          { name: "Git & GitHub Collaboration" },
          { name: "Lighthouse Performance (90+)" },
          { name: "WCAG AA Accessibility" },
          { name: "Vercel / GitHub Pages CI/CD" },
          { name: "API & Unit Testing" },
        ],
      },
    ],
    // TODO: [PASTE OR "none yet"] Add any new hackathons, competitive rankings, or certifications here
    certificationsNotice: "Academic projects and engineering builds verified on GitHub. Open for hackathon collaborations and production client engagements.",
  },

  contact: {
    sectionBadge: "Get in Touch",
    sectionTitle: "Let's build something remarkable together.",
    sectionSubtitle: "Have a website in mind or need a redesign? Tell me about your project, timeline, and goals. I'll get back to you within 24 hours with ideas and a straightforward estimate.",
    // Formspree endpoint placeholder:
    // TODO: [EMAIL/FORMSPREE] Replace with your Formspree endpoint e.g., "https://formspree.io/f/your_form_id"
    formspreeEndpoint: "https://formspree.io/f/TODO_ADD_FORMSPREE_ID",
    projectTypes: [
      "Business Website",
      "Landing Page",
      "Portfolio Site",
      "Custom Web Application",
      "Website Redesign / Speed Optimization",
      "Other / Consultation",
    ],
    availabilityNote: "Currently accepting freelance projects for this month · Based in Erode, India (IST / UTC+5:30) · Open to remote & global clients",
  },

  footer: {
    statement: "Crafted with precision by Keshika K S using React, TypeScript, and Tailwind CSS. Hosted on GitHub Pages.",
    copyrightText: `© ${new Date().getFullYear()} Keshika K S. All rights reserved.`,
  },
};
