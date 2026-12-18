const PROFILE = {
  name: "Paven S.",
  monogram: "P",
  role: "Founder of NiVOV | Information Technology Student",
  availability: "Let’s build something",
  institution: "Kongu Engineering College",
  degree: "B.Tech in Information Technology",
  location: "",
  email: "pavenpaven1326@gmail.com",
  phone: "+91 93607 37899",
  phoneHref: "tel:+919360737899",
  whatsappHref: "https://wa.me/919360737899",
  github: "https://github.com/paven13",
  githubHandle: "@paven13",
  linkedin: "https://www.linkedin.com/in/paven-s/",
  portfolioRepo: "https://github.com/paven13/paven13.github.io",
  headline:
    "Founder of NiVOV building business websites, landing pages & full-stack web apps.",
  intro:
    "Building fast, responsive business websites, portfolios, landing pages, full-stack applications, and targeted UI fixes.",
}

const SKILL_CATEGORIES=[{"title": "Programming Languages", "items": ["Java", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"]}, {"title": "Frontend Development", "items": ["Next.js", "React", "Tailwind CSS", "Vite", "Responsive Web Design"]}, {"title": "Backend Development", "items": ["Java SE (17/21)", "JDBC", "Multithreading", "CLI Systems"]}, {"title": "Databases", "items": ["MySQL", "PostgreSQL", "Relational Schema Design", "PreparedStatement"]}, {"title": "Tools & Technologies", "items": ["Git & GitHub", "Vercel", "Linux", "Windows Batch", "ESLint & Oxlint"]}];
const PROJECTS = [
  {
    slug: "ap-dental-care-demo",
    index: "01",
    repoName: "ap-dental-clinic",
    title: "AP Dental Care",
    subtitle: "Config-Driven Dental Clinic Website in Next.js & TypeScript",
    category: "Frontend & Web",
    year: "2026",
    featured: true,
    shortDescription:
      "Responsive healthcare website built with Next.js App Router, React, TypeScript, and Tailwind CSS, structured around modular clinic sections and centralized data configuration.",
    overview:
      "A production-deployed clinic website demo for AP Dental Care built with Next.js App Router and TypeScript. Every content block—from treatments and patient experience to appointment and contact details—is driven from a centralized configuration module for straightforward maintenance.",
    problemStatement:
      "Local clinics often rely on fragmented static pages that are difficult to update when treatments, clinic notices, or appointment details change, while still needing clear structure and mobile responsiveness for patients.",
    solution:
      "Architected a clean modular React component tree paired with a single source-of-truth config file (src/config/clinicData), semantic SEO metadata, smooth section scrolling, and Tailwind CSS v4 styling deployed on Vercel.",
    keyFeatures: [
      "Centralized clinic data layer (clinicData) powering metadata, services, and page content.",
      "Dedicated modular sections: Navbar, NoticeBanner, Hero, AboutClinic, Treatments, PatientExperience, AppointmentSection, ContactSection, and Footer.",
      "Structured coverage of treatments including Teeth Cleaning, Root Canal Treatment, Clear Aligners, Teeth Whitening, and Dental Implants.",
      "Responsive mobile-first layout with Next.js metadata & viewport configuration.",
      "Live production deployment hosted on Vercel.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide React",
      "Vercel",
    ],
    developmentProcess: [
      "Structured clinic content into a typed src/config/clinicData module to decouple UI from copy.",
      "Designed and built independent, reusable section components under src/components.",
      "Configured Next.js App Router SEO metadata, smooth scroll behavior, and responsive typography.",
      "Linted with ESLint and deployed live on Vercel.",
    ],
    visualCaption:
      "Component architecture: Centralized clinicData configuration driving nine modular Next.js clinic sections.",
    githubUrl: "https://github.com/paven13/ap-dental-clinic",
    liveDemoUrl: "https://ap-dental-care-demo.vercel.app",
    deploymentNote: "Live deployment hosted on Vercel.",
    primaryLanguage: "TypeScript",
  },
  {
    slug: "pawfect-pet-shop-demo",
    index: "02",
    repoName: "demo-petshop",
    title: "Pawfect — Pet Shop Storefront",
    subtitle: "Modular Retail Web Interface Built with React, TypeScript & Vite",
    category: "Frontend & Web",
    year: "2026",
    featured: true,
    shortDescription:
      "Interactive pet shop storefront featuring category filtering, modular product and service sections, testimonials, and smooth section navigation built with React and Vite.",
    overview:
      "A storefront web application ('Pawfect — Premium Pet Shop') engineered with React 19, TypeScript, and Vite. Organized into clean domain components covering product browsing, category selection, pet services, location info, and customer inquiry flows.",
    problemStatement:
      "Retail storefronts require clear product discoverability across categories alongside store services, location details, and quick contact paths without overwhelming shoppers.",
    solution:
      "Built a fast Vite + React TypeScript application with state-driven category filtering connecting CategoryGrid and ProductGrid, complemented by smooth offset section scrolling and reusable UI components.",
    keyFeatures: [
      "Interactive category selection linking CategoryGrid directly to ProductGrid filtering.",
      "Reusable ProductCard architecture alongside dedicated Services, WhyChooseUs, About, Testimonials, and Location sections.",
      "ContactSection, ContactForm, and FloatingWhatsAppButton for accessible store inquiries.",
      "Smooth header-offset scroll navigation across storefront sections.",
      "Typed project architecture organized across components, config, types, and utils with Oxlint verification.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "CSS",
      "Lucide React",
      "Oxlint",
    ],
    developmentProcess: [
      "Bootstrapped a lightweight React + TypeScript workspace using Vite.",
      "Separated storefront concerns into typed data configs, utilities, and 15 focused UI components.",
      "Wired interactive category state and smooth offset scrolling in App.tsx.",
      "Verified TypeScript compilation (tsc -b) and linting with Oxlint.",
    ],
    visualCaption:
      "Storefront structure: Category state filtering connected across modular Vite + React retail components.",
    githubUrl: "https://github.com/paven13/demo-petshop",
    liveDemoUrl: null,
    deploymentNote: "Source repository built with Vite (npm run dev / npm run build).",
    primaryLanguage: "TypeScript",
  },
];

