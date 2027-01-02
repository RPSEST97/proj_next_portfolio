export type Locale = "en" | "th";

export type WorkFilter = "all" | "ux" | "fullstack";

/** Transparent animated WebP turnaround. Both files share the still's framing. */
export type HeroAnimation = {
  /** For phones. */
  small: string;
  /** For tablets and desktops. */
  large: string;
};

export type CarouselCopy = {
  action: string;
  previous: string;
  next: string;
  empty: string;
  role: string;
  slideRole: string;
  hint: string;
  /** Joins a position and a total, as in "1 of 5". */
  of: string;
  newTab: string;
};

/** A 720x900 (4:5) photograph. */
export type Photo = {
  src: string;
  alt: string;
};

export type WorkCard = {
  id: string;
  title: string;
  meta: string;
  description: string;
  filter: Exclude<WorkFilter, "all">;
  /** External link, opened in a new tab. */
  href?: string;
  /** Optional cover image. Cards without one show their title. */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    position?: string;
  };
};

export type DetailCard = {
  label: string;
  title: string;
  description: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  detail: string;
};

export type SkillCard = {
  label: string;
  title: string;
  description: string;
};

export type CoverItem = {
  title: string;
  detail: string;
};

export type ExperienceRow = {
  name: string;
  detail: string;
  years: string;
};

export type DraftContent = {
  skipToContent: string;
  menu: string;
  close: string;
  workLink: string;
  contactLink: string;
  languageCode: string;
  languageSwitch: string;
  navLabel: string;
  themeToggle: string;
  themeLight: string;
  themeDark: string;
  switchToLight: string;
  switchToDark: string;
  heroName: string;
  heroLine: string;
  heroStill: string;
  heroAnimation?: HeroAnimation;
  delivery: string[];
  intro: string;
  processTitle: string;
  /** Trailing part of processTitle set in the accent style. */
  processAccent: string;
  steps: ProcessStep[];
  researchLine: string;
  researchLineEnd: string;
  researchSub: string;
  skills: SkillCard[];
  workTitle: string;
  carousel: CarouselCopy;
  filters: { id: WorkFilter; label: string }[];
  projects: WorkCard[];
  aboutTitle: string;
  aboutMeta: string;
  aboutBio: string;
  aboutPhotos: Photo[];
  contactMap: { embedUrl: string; label: string; title: string };
  bangkokTitle: string[];
  coversLabel: string;
  covers: CoverItem[];
  piecesTitle: string;
  piecesSub: string;
  details: DetailCard[];
  finemaLogo: string;
  houseLogo: string;
  finemaRole: string[];
  finemaDetail: string;
  houseRole: string[];
  houseDetail: string;
  experienceTitle: string;
  experience: ExperienceRow[];
  contactTitle: string;
  contactLocation: string;
  email: string;
  alias: string;
  footerWrite: string;
  footerName: string[];
  footerColumns: { title: string; items: string[] }[];
  footerNote: string;
};
