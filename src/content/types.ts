export type Locale = "both" | "en" | "th";

export type WorkFilter = "all" | "ux" | "fullstack";

/** Transparent turnaround clip. Both files share the still's framing. */
export type HeroVideo = {
  /** VP9 with alpha, for Chrome, Edge, and Firefox. */
  webm: string;
  /** H.264 with color on the left and the alpha matte on the right, drawn to a canvas in Safari. */
  packed: string;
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
  th: string;
};

export type SkillCard = {
  label: string;
  title: string;
  description: string;
};

export type CoverItem = {
  title: string;
  detail: string;
  th: string;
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
  languageLabel: string;
  themeLight: string;
  themeDark: string;
  switchToLight: string;
  switchToDark: string;
  heroName: string;
  heroLine: string;
  heroStill: string;
  heroVideo?: HeroVideo;
  delivery: string[];
  introEn: string;
  introTh: string[];
  processTitle: string;
  processTh: string;
  steps: ProcessStep[];
  researchTitle: string;
  researchLine: string;
  researchSub: string;
  researchTh: string;
  skills: SkillCard[];
  workTitle: string;
  workTh: string;
  filters: { id: WorkFilter; label: string }[];
  projects: WorkCard[];
  aboutTitle: string;
  aboutTh: string;
  aboutMeta: string;
  aboutEn: string;
  aboutBioTh: string;
  aboutPhotos: Photo[];
  contactMap: { embedUrl: string; label: string; title: string };
  bangkokTitle: string[];
  bangkokTh: string;
  coversLabel: string;
  coversLabelTh: string;
  covers: CoverItem[];
  piecesTitle: string;
  piecesSub: string;
  piecesTh: string;
  details: DetailCard[];
  finemaLogo: string;
  houseLogo: string;
  finemaRole: string[];
  finemaDetail: string;
  finemaPlace: string;
  houseRole: string[];
  houseDetail: string;
  housePlace: string;
  experienceTitle: string;
  experienceTh: string;
  experience: ExperienceRow[];
  contactTitle: string;
  contactTh: string;
  contactLocation: string;
  email: string;
  alias: string;
  aliasTh: string;
  footerWrite: string;
  footerName: string[];
  footerColumns: { title: string; items: string[] }[];
  footerNote: string;
};
