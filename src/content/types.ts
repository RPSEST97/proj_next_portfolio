export type Locale = "en" | "th";

export type NavItem = {
  href: string;
  label: string;
};

export type WorkItem = {
  id: string;
  title: string;
  meta: string;
  role: string;
  description: string;
  details: string[];
  tools: string[];
  links?: { label: string; href: string }[];
};

export type ProcessStep = {
  title: string;
  detail: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type TimelineItem = {
  title: string;
  org: string;
  place?: string;
  dates: string;
  detail?: string;
};

export type SiteContent = {
  localeName: string;
  skipToContent: string;
  menuOpen: string;
  menuClose: string;
  nav: {
    work: string;
    process: string;
    about: string;
    experience: string;
    contact: string;
  };
  theme: {
    light: string;
    dark: string;
    switchToLight: string;
    switchToDark: string;
  };
  language: {
    label: string;
    en: string;
    th: string;
  };
  hero: {
    name: string;
    headline: string;
    subhead: string;
    location: string;
    workCta: string;
    contactCta: string;
  };
  work: {
    title: string;
    intro: string;
  };
  projects: WorkItem[];
  process: {
    title: string;
    intro: string;
    steps: ProcessStep[];
    skillsTitle: string;
    skills: SkillGroup[];
  };
  about: {
    title: string;
    bio: string;
    timelineTitle: string;
    timeline: { label: string; detail: string }[];
  };
  experience: {
    title: string;
    rolesTitle: string;
    educationTitle: string;
    roles: TimelineItem[];
    education: TimelineItem[];
  };
  contact: {
    title: string;
    intro: string;
    emailLabel: string;
    locationLabel: string;
    location: string;
  };
  footer: {
    rights: string;
  };
};
