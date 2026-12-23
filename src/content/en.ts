import type { SiteContent } from "./types";

export const en: SiteContent = {
  localeName: "English",
  skipToContent: "Skip to content",
  menuOpen: "Menu",
  menuClose: "Close",
  nav: {
    work: "Work",
    process: "How I work",
    about: "About",
    experience: "Experience",
    contact: "Contact",
  },
  theme: {
    light: "Light",
    dark: "Dark",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
  },
  language: {
    label: "Language",
    en: "EN",
    th: "TH",
  },
  hero: {
    name: "Pon Sriwat",
    headline: "Full-Stack Engineer & UX Designer",
    subhead:
      "Bridging scalable Vue/React & GoLang engineering with MSc-grounded UX Design. Based in Bangkok, available for Thailand & global remote roles.",
    location: "Bangkok, Thailand",
    workCta: "View selected work",
    contactCta: "Contact me",
  },
  work: {
    title: "Selected work",
    intro:
      "UX research and product design alongside production full-stack work.",
  },
  projects: [
    {
      id: "aura",
      title: "Aura",
      meta: "MSc dissertation, 2025",
      role: "Solo UX Researcher, UI/UX Designer & Prototyper",
      description:
        "A designed device for listening to music, with 3D projection accompanying the music. The dissertation explores how AI-powered music and visuals can improve mental well-being.",
      details: [
        "Conceptual artefact: Aura, a portable AI-powered media player for well-being.",
        "Practice-based mixed methods, including a survey of 26 young adults aged 20 to 40 who regularly use music for relaxation or mood management.",
        "Music and Aura are separate apps so people can choose human-curated or AI-generated listening.",
      ],
      tools: [
        "Figma",
        "Autodesk 3ds Max",
        "After Effects",
        "Premiere Pro",
        "Photoshop",
      ],
    },
    {
      id: "finema",
      title: "Finema B2B FinTech dashboard",
      meta: "Finema, Bangkok",
      role: "Mid-Level Full Stack Developer",
      description:
        "A Vue 3 and TypeScript monitoring dashboard with role-based access for Admin, Client, and Customer, backed by GoLang microservices.",
      details: [
        "GoLang microservices with immutable blockchain auditing and cryptographic API signing.",
        "Dashboard built in Vue 3 and TypeScript with RBAC for Admin, Client, and Customer.",
      ],
      tools: ["Vue 3", "TypeScript", "GoLang"],
    },
    {
      id: "verscan",
      title: "Verscan",
      meta: "House of Dev",
      role: "Full-Stack Developer",
      description:
        "An asset-management platform built at House of Dev, including a drag-and-drop calendar, rating and review, and a Fortune Wheel discount engine.",
      details: [
        "Vue.js, Node.js, Sequelize, PostgreSQL, REST API, and Excel.",
        "JWT and Social OAuth 2.0 for Facebook, LINE, and Google.",
      ],
      tools: ["Vue.js", "Node.js", "Sequelize", "PostgreSQL"],
      links: [{ label: "verscan.com", href: "https://verscan.com" }],
    },
    {
      id: "bluuu",
      title: "Bluuu",
      meta: "House of Dev",
      role: "Full-Stack Developer & UI/UX Flow Implementation",
      description:
        "A matching and booking product with bilingual Thai and English email and social login flows, LINE notifications, and Pay Solutions payments.",
      details: [
        "Matching and tiering, booking, and Royal Thai Police record checks.",
        "Social OAuth 2.0 and LINE notifications.",
      ],
      tools: ["Vue.js", "Node.js", "Social OAuth 2.0", "Pay Solutions"],
      links: [{ label: "bluuu.co/en", href: "https://bluuu.co/en" }],
    },
  ],
  process: {
    title: "How I work",
    intro:
      "A hybrid path from research and architecture through design, build, and ship.",
    steps: [
      { title: "Discover", detail: "User research" },
      { title: "Define", detail: "Flows and architecture" },
      { title: "Design", detail: "Figma and prototyping" },
      { title: "Build", detail: "Vue/React, GoLang/Node.js" },
      { title: "Ship", detail: "AWS, Docker, CI/CD" },
    ],
    skillsTitle: "Skills",
    skills: [
      {
        title: "UX and research",
        items: ["User research", "User flows", "Figma", "Usability testing"],
      },
      {
        title: "Frontend",
        items: ["Vue.js", "React.js", "Next.js", "TypeScript"],
      },
      {
        title: "Backend",
        items: ["GoLang", "Node.js", "RESTful API design"],
      },
    ],
  },
  about: {
    title: "About",
    bio: "Strategic Full-Stack Software Engineer & UX Strategist with 4+ years of experience driving digital products across FinTech, B2B SaaS, marketplace, and creative technology sectors. Expert in Vue.js (Vue 3), React.js, TypeScript, and GoLang/Node.js back-ends, specializing in scalable, component-based systems. Holding an MSc in User Experience Design (Merit) from the University of Portsmouth, I bridge technical complexity and human-centered design to deliver intuitive, high-impact digital products aligned with business ROI.",
    timelineTitle: "Path",
    timeline: [
      {
        label: "KMITL",
        detail: "BSc in Information Technology, 2015–2019.",
      },
      {
        label: "House of Dev and Finema",
        detail:
          "Full-stack work in Bangkok, September 2020 to December 2023, with the two roles overlapping in 2022.",
      },
      {
        label: "University of Portsmouth",
        detail: "MSc User Experience Design, completed.",
      },
      {
        label: "Bangkok",
        detail: "Based in Bangkok, Thailand.",
      },
      {
        label: "RPS EST.1997",
        detail:
          "Music released on Spotify, Apple Music, and YouTube, from WooferLab Studio.",
      },
    ],
  },
  experience: {
    title: "Experience and education",
    rolesTitle: "Experience",
    educationTitle: "Education",
    roles: [
      {
        title: "Music Producer & Creative Media Designer",
        org: "WooferLab Studio",
        place: "Bangkok",
        dates: "March 2023 – May 2024",
        detail:
          "Music released as RPS EST.1997 on Spotify, Apple Music, and YouTube.",
      },
      {
        title: "Mid-Level Full Stack Developer",
        org: "Finema",
        place: "Bangkok",
        dates: "February 2022 – December 2023",
        detail:
          "GoLang microservices and a Vue 3 monitoring dashboard with RBAC.",
      },
      {
        title: "Full Stack Developer",
        org: "House of Dev",
        place: "Bangkok",
        dates: "September 2020 – December 2022",
        detail: "Named platforms: Verscan, Bluuu, and CDIO 2021.",
      },
    ],
    education: [
      {
        title: "MSc User Experience Design (Merit)",
        org: "University of Portsmouth",
        dates: "September 2024 – September 2025",
        detail: "Completed. Awarded 8 December 2025.",
      },
      {
        title: "BSc in Information Technology",
        org: "KMITL",
        dates: "2015–2019",
        detail: "Network and System Technology.",
      },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Email is the best way to reach me.",
    emailLabel: "Email",
    locationLabel: "Location",
    location: "Bangkok, Thailand",
  },
  footer: {
    rights: "Pon Sriwat",
  },
};
