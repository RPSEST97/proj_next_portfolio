import type { SiteContent } from "./types";

export const th: SiteContent = {
  localeName: "ไทย",
  skipToContent: "ข้ามไปยังเนื้อหา",
  menuOpen: "เมนู",
  menuClose: "ปิด",
  nav: {
    work: "ผลงาน",
    process: "วิธีทำงาน",
    about: "เกี่ยวกับ",
    experience: "ประสบการณ์",
    contact: "ติดต่อ",
  },
  theme: {
    light: "สว่าง",
    dark: "มืด",
    switchToLight: "เปลี่ยนเป็นโหมดสว่าง",
    switchToDark: "เปลี่ยนเป็นโหมดมืด",
  },
  language: {
    label: "ภาษา",
    en: "EN",
    th: "TH",
  },
  hero: {
    name: "Pon Sriwat",
    headline: "วิศวกร Full-Stack และนักออกแบบ UX",
    subhead:
      "เชื่อมงานวิศวกรรม Vue/React และ GoLang ที่ขยายระบบได้ เข้ากับการออกแบบ UX จากวุฒิปริญญาโท อยู่ที่กรุงเทพฯ พร้อมรับงานในประเทศไทยและงานรีโมตทั่วโลก",
    location: "กรุงเทพฯ ประเทศไทย",
    workCta: "ดูผลงานที่คัดสรร",
    contactCta: "ติดต่อ",
  },
  work: {
    title: "ผลงานที่คัดสรร",
    intro: "งานวิจัยและออกแบบผลิตภัณฑ์ คู่กับงาน Full-Stack ที่ใช้งานจริง",
  },
  projects: [
    {
      id: "aura",
      title: "Aura",
      meta: "วิทยานิพนธ์ปริญญาโท ปี 2025",
      role: "นักวิจัย UX นักออกแบบ UI/UX และผู้สร้างต้นแบบแบบเดี่ยว",
      description:
        "อุปกรณ์ที่ออกแบบมาสำหรับฟังเพลง พร้อมการฉายภาพ 3 มิติที่ประกอบกับเสียงเพลง วิทยานิพนธ์สำรวจว่าดนตรีและภาพที่ขับเคลื่อนด้วย AI จะช่วยความเป็นอยู่ทางจิตใจได้อย่างไร",
      details: [
        "ชิ้นงานแนวคิด: Aura เครื่องเล่นสื่อพกพาที่ขับเคลื่อนด้วย AI เพื่อสุขภาวะ",
        "ใช้วิธีผสมแบบปฏิบัติเป็นฐาน รวมแบบสำรวจผู้ใหญ่วัยหนุ่มสาว 26 คน อายุ 20 ถึง 40 ปี ที่ใช้ดนตรีเพื่อผ่อนคลายหรือจัดการอารมณ์เป็นประจำ",
        "แยกแอป Music และ Aura เพื่อให้เลือกฟังเนื้อหาที่คนคัดสรรหรือที่ AI สร้างได้",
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
      title: "แดชบอร์ด FinTech แบบ B2B ของ Finema",
      meta: "Finema กรุงเทพฯ",
      role: "Mid-Level Full Stack Developer",
      description:
        "แดชบอร์ดติดตามผลด้วย Vue 3 และ TypeScript มีสิทธิ์ตามบทบาทสำหรับ Admin, Client และ Customer ทำงานร่วมกับไมโครเซอร์วิส GoLang",
      details: [
        "ไมโครเซอร์วิส GoLang พร้อมการตรวจสอบแบบบล็อกเชนที่ไม่แก้ไขย้อนหลัง และการลงนาม API ด้วยรหัสลับ",
        "แดชบอร์ด Vue 3 และ TypeScript พร้อม RBAC สำหรับ Admin, Client และ Customer",
      ],
      tools: ["Vue 3", "TypeScript", "GoLang"],
    },
    {
      id: "verscan",
      title: "Verscan",
      meta: "House of Dev",
      role: "Full-Stack Developer",
      description:
        "แพลตฟอร์มจัดการสินทรัพย์ที่สร้างที่ House of Dev มีปฏิทินลากวาง การให้คะแนนและรีวิว และระบบส่วนลด Fortune Wheel",
      details: [
        "Vue.js, Node.js, Sequelize, PostgreSQL, REST API และ Excel",
        "JWT และ Social OAuth 2.0 สำหรับ Facebook, LINE และ Google",
      ],
      tools: ["Vue.js", "Node.js", "Sequelize", "PostgreSQL"],
      links: [{ label: "verscan.com", href: "https://verscan.com" }],
    },
    {
      id: "bluuu",
      title: "Bluuu",
      meta: "House of Dev",
      role: "Full-Stack Developer และออกแบบโฟลว์ UI/UX",
      description:
        "ผลิตภัณฑ์จับคู่และจองคิว มีอีเมลและโซเชียลล็อกอินสองภาษาไทย-อังกฤษ การแจ้งเตือน LINE และการชำระเงินผ่าน Pay Solutions",
      details: [
        "การจับคู่และจัดระดับ การจอง และการตรวจประวัติกับสำนักงานตำรวจแห่งชาติ",
        "Social OAuth 2.0 และการแจ้งเตือน LINE",
      ],
      tools: ["Vue.js", "Node.js", "Social OAuth 2.0", "Pay Solutions"],
      links: [{ label: "bluuu.co/en", href: "https://bluuu.co/en" }],
    },
  ],
  process: {
    title: "วิธีทำงาน",
    intro: "เส้นทางผสมจากการวิจัยและสถาปัตยกรรม ไปสู่การออกแบบ การสร้าง และการส่งมอบ",
    steps: [
      { title: "ค้นหา", detail: "วิจัยผู้ใช้" },
      { title: "กำหนด", detail: "โฟลว์และสถาปัตยกรรม" },
      { title: "ออกแบบ", detail: "Figma และต้นแบบ" },
      { title: "สร้าง", detail: "Vue/React, GoLang/Node.js" },
      { title: "ส่งมอบ", detail: "AWS, Docker, CI/CD" },
    ],
    skillsTitle: "ทักษะ",
    skills: [
      {
        title: "UX และการวิจัย",
        items: ["วิจัยผู้ใช้", "User flows", "Figma", "ทดสอบการใช้งาน"],
      },
      {
        title: "Frontend",
        items: ["Vue.js", "React.js", "Next.js", "TypeScript"],
      },
      {
        title: "Backend",
        items: ["GoLang", "Node.js", "ออกแบบ RESTful API"],
      },
    ],
  },
  about: {
    title: "เกี่ยวกับ",
    bio: "นักพัฒนาซอฟต์แวร์ Full-Stack และนักออกแบบ UX/UI ที่มีประสบการณ์มากกว่า 4 ปี ในการสร้างผลิตภัณฑ์ดิจิทัลทั้งสาย FinTech, B2B SaaS, Marketplace และ Creative Tech เชี่ยวชาญด้าน Vue.js (Vue 3), React.js, TypeScript, GoLang และ Node.js ควบคู่กับวุฒิปริญญาโท MSc in User Experience Design (Merit) จาก University of Portsmouth ประเทศอังกฤษ ถนัดการเชื่อมโยงระหว่างการออกแบบที่เข้าใจผู้ใช้จริง (User-Centered Design) กับสถาปัตยกรรมระบบที่รองรับการขยายตัว เพื่อส่งมอบงานที่ใช้งานง่ายและสร้างผลลัพธ์ทางธุรกิจได้จริง",
    timelineTitle: "เส้นทาง",
    timeline: [
      {
        label: "KMITL",
        detail: "ปริญญาตรีสาขาเทคโนโลยีสารสนเทศ ปี 2015–2019",
      },
      {
        label: "House of Dev และ Finema",
        detail:
          "งาน Full-Stack ที่กรุงเทพฯ ตั้งแต่กันยายน 2020 ถึงธันวาคม 2023 โดยสองตำแหน่งซ้อนกันในปี 2022",
      },
      {
        label: "University of Portsmouth",
        detail: "MSc User Experience Design สำเร็จการศึกษาแล้ว",
      },
      {
        label: "กรุงเทพฯ",
        detail: "อยู่ที่กรุงเทพฯ ประเทศไทย",
      },
      {
        label: "RPS EST.1997",
        detail:
          "เผยแพร่ดนตรีบน Spotify, Apple Music และ YouTube จาก WooferLab Studio",
      },
    ],
  },
  experience: {
    title: "ประสบการณ์และการศึกษา",
    rolesTitle: "ประสบการณ์",
    educationTitle: "การศึกษา",
    roles: [
      {
        title: "Music Producer และ Creative Media Designer",
        org: "WooferLab Studio",
        place: "กรุงเทพฯ",
        dates: "มีนาคม 2023 – พฤษภาคม 2024",
        detail:
          "เผยแพร่ดนตรีในชื่อ RPS EST.1997 บน Spotify, Apple Music และ YouTube",
      },
      {
        title: "Mid-Level Full Stack Developer",
        org: "Finema",
        place: "กรุงเทพฯ",
        dates: "กุมภาพันธ์ 2022 – ธันวาคม 2023",
        detail:
          "ไมโครเซอร์วิส GoLang และแดชบอร์ดติดตามผล Vue 3 พร้อม RBAC",
      },
      {
        title: "Full Stack Developer",
        org: "House of Dev",
        place: "กรุงเทพฯ",
        dates: "กันยายน 2020 – ธันวาคม 2022",
        detail: "แพลตฟอร์มที่ระบุชื่อ: Verscan, Bluuu และ CDIO 2021",
      },
    ],
    education: [
      {
        title: "MSc User Experience Design (Merit)",
        org: "University of Portsmouth",
        dates: "กันยายน 2024 – กันยายน 2025",
        detail: "สำเร็จการศึกษาแล้ว ได้รับปริญญาเมื่อ 8 ธันวาคม 2025",
      },
      {
        title: "ปริญญาตรีสาขาเทคโนโลยีสารสนเทศ",
        org: "KMITL",
        dates: "2015–2019",
        detail: "Network and System Technology",
      },
    ],
  },
  contact: {
    title: "ติดต่อ",
    intro: "อีเมลเป็นช่องทางที่ติดต่อได้สะดวกที่สุด",
    emailLabel: "อีเมล",
    locationLabel: "ที่อยู่",
    location: "กรุงเทพฯ ประเทศไทย",
  },
  footer: {
    rights: "Pon Sriwat",
  },
};
