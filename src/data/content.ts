export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceRow {
  index: string;
  name: string;
  scope: string;
  detail: string;
}

export interface ProjectEntry {
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  challenge: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  isConcept?: boolean;
}

export interface ProcessRow {
  number: string;
  phase: string;
  timeline: string;
  deliverable: string;
}

export interface ToolColumn {
  category: string;
  items: string[];
}

export interface SiteContent {
  personal: {
    name: string;
    monogram: string;
    role: string;
    tagline: string;
    subline: string;
    availability: string;
    email: string;
    phoneFormatted: string;
    phoneRaw: string;
    whatsappUrl: string;
    location: string;
    college: string;
    degree: string;
    social: {
      github: string;
      linkedin: string;
      blog: string;
      instagram: string;
    };
  };
  navigation: NavLink[];
  hero: {
    headline: string;
    subline: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
  };
  services: {
    title: string;
    rows: ServiceRow[];
  };
  work: {
    title: string;
    rows: ProjectEntry[];
  };
  process: {
    title: string;
    rows: ProcessRow[];
  };
  about: {
    title: string;
    headline: string;
    paragraphs: string[];
    tools: ToolColumn[];
  };
  contact: {
    title: string;
    email: string;
    phoneFormatted: string;
    phoneRaw: string;
    whatsappUrl: string;
    subline: string;
    formspreeEndpoint: string;
    projectTypes: string[];
  };
  footer: {
    colophon: string;
    copyright: string;
  };
}

export const CONTENT: SiteContent = {
  personal: {
    name: "KESHIKA K S",
    monogram: "KS",
    role: "Freelance Website Developer",
    tagline: "Websites that work as hard as you do.",
    subline: "I build websites for small businesses and founders. Direct communication, clean engineering, no agency layers.",
    availability: "Available for projects — Q4 2026",

    email: "keshika0608@gmail.com",
    phoneFormatted: "+91 87543 81340",
    phoneRaw: "+918754381340",
    whatsappUrl: "https://wa.me/918754381340",

    location: "Erode, Tamil Nadu, India · Remote worldwide",
    college: "Kongu Engineering College",
    degree: "B.Tech Information Technology, 2nd Year",

    social: {
      github: "https://github.com/keshikaks",
      linkedin: "https://www.linkedin.com/in/keshika-k-s-06b9b93a9/",
      blog: "https://kesh0608.blogspot.com/",
      instagram: "https://www.instagram.com/herthoughtsbykesh/",
    },
  },

  navigation: [
    { label: "Index", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    headline: "Websites that work as hard as you do.",
    subline: "I build websites for small businesses and independent founders. Direct communication, clean engineering, no agency layers.",
    ctaPrimary: {
      label: "Start a project",
      href: "#contact",
    },
    ctaSecondary: {
      label: "View index ↓",
      href: "#work",
    },
  },

  work: {
    title: "SELECTED WORK",
    rows: [
      {
        index: "01",
        title: "MEDBOX",
        category: "Healthcare Platform",
        year: "2026",
        summary: "A full-stack medicine management system with daily dosage timelines, low-stock alerts, and read-only caregiver supervision.",
        challenge: "What was hard: Enforcing strict server-side read-only role barriers for family caregivers (HTTP 403 on mutations) while maintaining idempotent real-time dose logging with Prisma and building strict guardrails so the Gemini assistant never diagnoses or prescribes.",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Gemini API"],
        githubUrl: "https://github.com/keshikaks/MEDBOX-",
      },
      {
        index: "02",
        title: "WEATHERGPT",
        category: "Weather Interface",
        year: "2026",
        summary: "A weather forecast interface backed by MET Norway Locationforecast meteorological data and Groq/Qwen natural-language interpretation.",
        challenge: "What was hard: Grounding conversational answers entirely in raw hourly forecast facts with zero model hallucination, reverse-geocoding coordinates, and strict caching of external meteorological requests.",
        stack: ["React", "Vite", "TypeScript", "Python", "Flask", "MET Norway API", "Groq Qwen"],
        githubUrl: "https://github.com/keshikaks/WeatherGPT",
      },
      {
        index: "03",
        title: "JOCKY",
        category: "Scripting Language",
        year: "2026",
        summary: "A lightweight domain-specific scripting language designed for digital forensic triage and system analysis.",
        challenge: "What was hard: Implementing a complete language execution pipeline from scratch in Rust—Lexer, recursive-descent Parser, AST, and Runtime—with reusable evidence variables for process listing, network connection tracking, and file hashing.",
        stack: ["Rust", "Lexer", "Parser", "AST", "Runtime", "Systems Programming"],
        githubUrl: "https://github.com/keshikaks/JOCKY",
      },
      {
        index: "04",
        title: "MP3 AUDIO COMPRESSOR",
        category: "Audio Engineering Tool",
        year: "2026",
        summary: "A terminal audio compression and measurement system using FFmpeg's libmp3lame encoder to evaluate bitrate trade-offs.",
        challenge: "What was hard: Constructing verified subprocess execution across five target bitrates (96 to 320 kbps), calculating exact byte-level storage savings without destructive file overwrites, and handling OS-native file dialogs.",
        stack: ["Python", "FFmpeg libmp3lame", "Tkinter", "Unit Testing"],
        githubUrl: "https://github.com/keshikaks/MP3-Audio-Compressor",
      },
      {
        index: "05",
        title: "SPEC WEBSITES",
        category: "Concept Work",
        year: "2026",
        summary: "Editorial and commercial spec websites exploring layout structures, typography hierarchy, and interaction patterns for small businesses.",
        challenge: "What was hard: Designing realistic brand architectures from scratch without relying on generic components, verifying responsive stress points, and preparing deployable demo environments.",
        stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
        githubUrl: "https://github.com/keshikaks",
        isConcept: true,
      },
    ],
  },

  services: {
    title: "SERVICES",
    rows: [
      {
        index: "01",
        name: "Business Websites",
        scope: "Multi-page company sites",
        detail: "Clean, fast multi-page sites that explain what you do and make it easy for customers to contact you.",
      },
      {
        index: "02",
        name: "Landing Pages",
        scope: "Single-page campaign sites",
        detail: "Single-page destinations designed around one specific action: booking a call, buying a product, or joining a list.",
      },
      {
        index: "03",
        name: "Portfolio Sites",
        scope: "Personal & creative sites",
        detail: "Typographic, structured websites for founders, designers, and specialists who need their work taken seriously.",
      },
      {
        index: "04",
        name: "Custom Web Applications",
        scope: "Interactive tools & dashboards",
        detail: "Dynamic frontend interfaces and authenticated dashboards backed by PostgreSQL and robust APIs.",
      },
    ],
  },

  process: {
    title: "PROCESS",
    rows: [
      {
        number: "01",
        phase: "Discuss & Scope",
        timeline: "Days 1–2",
        deliverable: "We define goals, scope, and target deadlines. You get a fixed quote and schedule before any code is written.",
      },
      {
        number: "02",
        phase: "Design & Structure",
        timeline: "Days 3–5",
        deliverable: "We establish typography, layout structure, and copy flow. You review a clickable layout draft.",
      },
      {
        number: "03",
        phase: "Build & Test",
        timeline: "Days 6–10",
        deliverable: "I code the site with clean semantic HTML, TypeScript, and modern CSS, testing across mobile and desktop browsers.",
      },
      {
        number: "04",
        phase: "Deploy & Handoff",
        timeline: "Day 11+",
        deliverable: "We connect your domain, configure DNS and contact forms, verify load speeds, and hand over complete repository access.",
      },
    ],
  },

  about: {
    title: "ABOUT",
    headline: "Second-year IT student at Kongu Engineering College. I learn by shipping.",
    paragraphs: [
      "I build software because I enjoy taking messy real-world problems—like medicine adherence, digital forensic triage, or audio compression—and reducing them to clear, working code.",
      "As a freelance developer, I work directly with small businesses and independent founders. No agency layers, no account managers, and no inflated promises. You talk to the person writing every line of code.",
      "I care about hard edges, fast load times, and typography that respects the reader. When you hire me, you get focused execution and code you actually own.",
    ],
    tools: [
      {
        category: "Core Technologies",
        items: [
          "TypeScript",
          "React & Next.js",
          "Tailwind CSS",
          "Python & Flask",
          "Rust",
          "Java & Spring Boot",
          "PostgreSQL & Prisma",
          "Semantic HTML & CSS",
        ],
      },
      {
        category: "Tools & Practices",
        items: [
          "Git & GitHub Workflows",
          "Vite & Node.js Tooling",
          "RESTful API Integration",
          "FFmpeg Audio Pipelines",
          "Terminal & Shell Scripting",
          "WCAG AA Contrast Testing",
          "Responsive Layout Debugging",
          "GitHub Actions CI/CD",
        ],
      },
    ],
  },

  contact: {
    title: "CONTACT",
    email: "keshika0608@gmail.com",
    phoneFormatted: "+91 87543 81340",
    phoneRaw: "+918754381340",
    whatsappUrl: "https://wa.me/918754381340",
    subline: "Have a website in mind or need an honest estimate? Call, WhatsApp, write directly, or submit the form below. I respond within 24 hours.",
    // TODO: [FORMSPREE] Paste your Formspree endpoint e.g., "https://formspree.io/f/your_form_id"
    formspreeEndpoint: "https://formspree.io/f/TODO_ADD_FORMSPREE_ID",
    projectTypes: [
      "Business Website",
      "Landing Page",
      "Portfolio Site",
      "Custom Web Application",
      "Other / Consultation",
    ],
  },

  footer: {
    colophon: "Designed & coded by Keshika K S with React, TypeScript, and Tailwind CSS. Hosted on GitHub Pages.",
    copyright: `© ${new Date().getFullYear()} Keshika K S. All rights reserved.`,
  },
};
