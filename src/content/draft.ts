import type { DraftContent } from "./types";

export const draft: DraftContent = {
  skipToContent: "Skip to content",
  menu: "MENU",
  close: "CLOSE",
  workLink: "Work",
  contactLink: "Contact",
  languageLabel: "EN / ไทย",
  themeLight: "LIGHT",
  themeDark: "DARK",
  switchToLight: "Switch to light mode",
  switchToDark: "Switch to dark mode",
  heroName: "RAPHATSAK",
  heroLine: "What do You Desire ?",
  heroStill: "/images/hero-still.webp",
  heroVideo: { webm: "/videos/hero-turn.webm", packed: "/videos/hero-turn-packed.mp4" },
  delivery: ["DISCOVER", "DEFINE", "DESIGN", "DEVELOP", "DELIVER"],
  introEn:
    "Clear interfaces, reliable builds, and a design process that starts with requirements. Ease of use, a calm finish, and a steady plan come together, with the team and the client aligned in fluent Thai and English.",
  introTh: [
    "ออกแบบให้ใช้งานง่าย สร้างงานที่นำไปใช้ได้จริง และเริ่มจากความต้องการของงานเป็นลำดับแรก",
    "ดูแลให้งานเรียบร้อยและเป็นไปตามแผน พร้อมประสานงานระหว่างทีมและลูกค้าได้ทั้งภาษาไทยและภาษาอังกฤษ",
  ],
  processTitle: "How he works",
  processTh: "วิธีทำงาน",
  steps: [
    {
      number: "01",
      title: "Discover",
      detail: "User research",
      th: "ค้นหาและวิจัยผู้ใช้",
    },
    {
      number: "02",
      title: "Define",
      detail: "Flows and architecture",
      th: "โฟลว์และสถาปัตยกรรม",
    },
    {
      number: "03",
      title: "Design",
      detail: "Figma and prototyping",
      th: "ออกแบบบน Figma",
    },
    {
      number: "04",
      title: "Develop",
      detail: "Full-stack development",
      th: "พัฒนาส่วนหน้าและหลังบ้าน",
    },
    {
      number: "05",
      title: "Deliver",
      detail: "From staging to production",
      th: "ส่งมอบขึ้นระบบ",
    },
  ],
  researchTitle: "Research leads.\nEngineering completes it.",
  researchLine: "Research leads.",
  researchSub: "UX research with Vue, React, TypeScript, and GoLang.",
  researchTh: "วิจัยผู้ใช้นำทาง งานวิศวกรรมทำให้งานเสร็จ",
  skills: [
    {
      label: "PRACTICE",
      title: "UX/UI",
      description:
        "User research, flows, wireframes, prototypes, usability testing, Figma.",
    },
    {
      label: "FRONTEND",
      title: "Vue and React",
      description:
        "Vue 3, React, Next.js, TypeScript, component systems.",
    },
    {
      label: "BACKEND",
      title: "GoLang, Node.js",
      description: "REST APIs, JWT, social OAuth, PostgreSQL, MySQL.",
    },
    {
      label: "SHIP",
      title: "Cloud and CI",
      description: "AWS, Docker, Kubernetes, GitHub Actions.",
    },
  ],
  workTitle: "Selected work",
  workTh: "ผลงานที่เลือก",
  filters: [
    { id: "all", label: "ALL" },
    { id: "ux", label: "UX AND RESEARCH" },
    { id: "fullstack", label: "FULL-STACK WEB" },
  ],
  projects: [
    {
      id: "aura",
      title: "Aura",
      meta: "2025",
      description:
        "A compact, iPod-like music player with built-in AI and internet access. It senses your emotions, picks the next song from your playlist, and projects holograms so you can see and hear music anytime, anywhere.",
      filter: "ux",
      href: "https://youtu.be/zdcPcpfoIrw",
      image: {
        src: "/images/work/aura.webp",
        alt: "Three views of the Aura portable music player",
        width: 1200,
        height: 750,
        position: "center",
      },
    },
    {
      id: "finema",
      href: "https://www.finema.co/",
      title: "Finema",
      meta: "2022–23",
      description:
        "Finema builds privacy-preserving digital identity, verification, and trust infrastructure, helping governments and businesses deliver secure, seamless digital services.",
      filter: "fullstack",
      image: {
        src: "/images/work/finema.webp",
        alt: "Finema company website",
        width: 1100,
        height: 588,
        position: "left center",
      },
    },
    {
      id: "verscan",
      href: "https://www.verscan.com/",
      title: "Verscan",
      meta: "House of Dev",
      description: 
        "An asset management web app that records each asset's purchase date, condition, location, and end-of-life status, so staff can update values for year-end valuation.",
      filter: "fullstack",
      image: {
        src: "/images/work/verscan.webp",
        alt: "Verscan asset management dashboard",
        width: 1100,
        height: 616,
        position: "left top",
      },
    },
    {
      id: "bluuu",
      href: "https://bluuu.co/en/",
      title: "Bluuu",
      meta: "House of Dev",
      description:
        "A platform that connects customers who need a housekeeper with available housekeepers, handling search and matching to bring both sides together.",
      filter: "fullstack",
      image: {
        src: "/images/work/bluuu.webp",
        alt: "Bluuu home cleaning booking website",
        width: 1100,
        height: 688,
        position: "center top",
      },
    },
    {
      id: "cdio2021",
      href: "https://cdio2021.chula.ac.th/",
      title: "CDIO 2021",
      meta: "2021",
      description:
        "The website for the 2021 international CDIO conference on engineering education, hosted at Chulalongkorn University in Thailand, sharing conference information and news.",
      filter: "fullstack",
      image: {
        src: "/images/work/cdio2021.webp",
        alt: "Website of the 17th International CDIO Conference",
        width: 1100,
        height: 688,
        position: "center top",
      },
    },
  ],
  aboutTitle: "About",
  aboutTh: "เกี่ยวกับฉัน",
  aboutMeta: "4+ YEARS · MSC UX DESIGN · BANGKOK",
  aboutEn:
    "Strategic Full-Stack Software Engineer and UX Strategist with 4+ years of experience across FinTech, B2B SaaS, marketplace, and creative technology. Vue.js, React.js, TypeScript, and GoLang/Node.js, with an MSc in User Experience Design (Merit) from the University of Portsmouth.",
  aboutBioTh:
    "นักพัฒนาซอฟต์แวร์ Full-Stack และนักออกแบบ UX/UI ที่มีประสบการณ์มากกว่า 4 ปี ในการสร้างผลิตภัณฑ์ดิจิทัลทั้งสาย FinTech, B2B SaaS, Marketplace และ Creative Tech เชี่ยวชาญด้าน Vue.js, React.js, TypeScript, GoLang และ Node.js ควบคู่กับวุฒิปริญญาโท MSc in User Experience Design (Merit) จาก University of Portsmouth",
  aboutPhotos: [
    {
      src: "/images/photos/graduation-spinnaker.webp",
      alt: "Raphatsak in graduation cap and gown, holding a scroll by the waterfront with the Spinnaker Tower behind him",
    },
    {
      src: "/images/photos/graduation-guildhall.webp",
      alt: "Raphatsak in a graduation gown, holding his cap in front of a statue outside the Guildhall",
    },
  ],
  // Pin on the middle of Din Daeng district, with no specific address.
  contactMap: {
    embedUrl: "https://www.google.com/maps?q=13.7781,100.5592&z=14&hl=en&output=embed",
    label: "Din Daeng, Bangkok 10400",
    title: "Map of Din Daeng, Bangkok 10400",
  },
  bangkokTitle: ["Based in Bangkok.", "Open to Thailand and remote roles."],
  bangkokTh: "อยู่ที่กรุงเทพ พร้อมงานในประเทศไทยและงานรีโมต",
  coversLabel: "WHAT THE WORK COVERS",
  coversLabelTh: "ขอบเขตงาน",
  covers: [
    {
      title: "UX research and interface",
      detail: "Personas, flows, Figma prototypes, usability tests.",
      th: "วิจัยผู้ใช้ ออกแบบหน้าจอ และทดสอบ",
    },
    {
      title: "Full-stack product builds",
      detail: "Vue or React fronts, GoLang or Node services.",
      th: "หน้าบ้านและบริการหลังบ้าน",
    },
    {
      title: "Secure access and payments",
      detail: "JWT, social OAuth, payment gateways.",
      th: "สิทธิ์เข้าใช้และการชำระเงิน",
    },
    {
      title: "Creative media",
      detail: "RPS EST.1997, WooferLab, music and motion.",
      th: "งานดนตรีและสื่อภาพเคลื่อนไหว",
    },
  ],
  piecesTitle: "From brief to a product people can use.",
  piecesSub: "Four pieces, each with a different shape.",
  piecesTh: "สี่ผลงาน คนละรูปแบบ",
  details: [
    {
      label: "AURA",
      title: "Research artefact",
      description:
        "Portable AI media-player concept for well-being. Likelihood to recommend 3.84 / 4.",
    },
    {
      label: "FINEMA",
      title: "Monitoring dashboard",
      description:
        "Admin, Client, and Customer roles. Load times cut by 40%.",
    },
    {
      label: "VERSCAN",
      title: "Asset operations",
      description: "Vue.js, Node.js, PostgreSQL. verscan.com",
    },
    {
      label: "BLUUU",
      title: "Matching and booking",
      description:
        "Thai and English login, Pay Solutions, LINE notifications. bluuu.co/en",
    },
  ],
  finemaLogo: "/images/companies/finema.webp",
  houseLogo: "/images/companies/house-of-dev.webp",
  finemaRole: [
    "Mid-Level Full Stack Developer, Bangkok,",
    "February 2022 – December 2023.",
  ],
  finemaDetail:
    "GoLang microservices, Vue 3 dashboard with role-based access, and deployment with AWS, Docker, and CI/CD.",
  finemaPlace: "Finema กรุงเทพ",
  houseRole: [
    "Full Stack Developer, Bangkok, September",
    "2020 – December 2022.",
  ],
  houseDetail: "Verscan, Bluuu, and CDIO 2021.",
  housePlace: "House of Dev กรุงเทพ",
  experienceTitle: "Experience and education",
  experienceTh: "ประสบการณ์และการศึกษา",
  experience: [
    {
      name: "Finema",
      detail:
        "Mid-Level Full Stack Developer, Bangkok. February 2022 – December 2023. Vue 3, TypeScript, GoLang, AWS.",
      years: "2022–23",
    },
    {
      name: "House of Dev",
      detail:
        "Full Stack Developer, Bangkok. September 2020 – December 2022. Verscan, Bluuu, CDIO 2021.",
      years: "2020–22",
    },
    {
      name: "WooferLab",
      detail:
        "Music Producer and Creative Media Designer, Bangkok. March 2023 – May 2024. Releases as RPS EST.1997.",
      years: "2023–24",
    },
    {
      name: "Portsmouth",
      detail:
        "MSc User Experience Design (Merit), University of Portsmouth. Awarded 8 December 2025.",
      years: "2025",
    },
    {
      name: "KMITL",
      detail:
        "BSc Information Technology, Network and System Technology, 2015–2019.",
      years: "2015–19",
    },
  ],
  contactTitle: "Contact",
  contactTh: "ติดต่อ",
  contactLocation: "Bangkok, Thailand (GMT+7)",
  email: "raphatsak13@gmail.com",
  alias: "Creative alias RPS EST.1997 · YouTube @RPS_rapper_",
  aliasTh: "นามแฝงงานสร้างสรรค์ RPS EST.1997",
  footerWrite: "Write to raphatsak13@gmail.com",
  footerName: ["RAPHATSAK", "SRIWATANAWORACHAI"],
  footerColumns: [
    { title: "WORK", items: ["Aura", "Finema", "Verscan", "Bluuu"] },
    {
      title: "ABOUT",
      items: ["How he works", "Experience", "Education", "Contact"],
    },
    {
      title: "PLACE",
      items: ["Bangkok, Thailand", "GMT+7", "Thai and English"],
    },
  ],
  footerNote:
    "Design sample only. Not the live portfolio. Porcelain theme, December 2026.",
};
