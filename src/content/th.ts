import { draft } from "./draft";
import type { DraftContent, WorkCard } from "./types";

const projectCopy: Record<string, { description: string; alt: string }> = {
  aura: {
    description:
      "เครื่องเล่นเพลงขนาดกะทัดรัดคล้าย iPod ที่มี AI ในตัวและเชื่อมต่ออินเทอร์เน็ตได้ รับรู้อารมณ์ของคุณแล้วเลือกเพลงถัดไปจากเพลย์ลิสต์ พร้อมฉายภาพโฮโลแกรม ให้คุณได้ทั้งฟังและชมดนตรีทุกที่ทุกเวลา",
    alt: "เครื่องเล่นเพลงพกพา Aura จากสามมุมมอง",
  },
  finema: {
    description:
      "Finema พัฒนาโครงสร้างพื้นฐานด้านอัตลักษณ์ดิจิทัล การยืนยันตัวตน และความน่าเชื่อถือ ที่คำนึงถึงความเป็นส่วนตัว ช่วยให้ภาครัฐและภาคธุรกิจให้บริการดิจิทัลได้อย่างปลอดภัยและราบรื่น",
    alt: "เว็บไซต์บริษัท Finema",
  },
  verscan: {
    description:
      "เว็บแอปสำหรับบริหารจัดการทรัพย์สิน บันทึกวันที่ซื้อ สภาพ สถานที่จัดเก็บ และสถานะเมื่อหมดอายุการใช้งาน ช่วยให้เจ้าหน้าที่อัปเดตมูลค่าเพื่อประเมินทรัพย์สินตอนสิ้นปีได้สะดวก",
    alt: "แดชบอร์ดบริหารจัดการทรัพย์สินของ Verscan",
  },
  bluuu: {
    description:
      "แพลตฟอร์มที่เชื่อมลูกค้าที่ต้องการแม่บ้านเข้ากับแม่บ้านที่พร้อมให้บริการ ดูแลตั้งแต่การค้นหาไปจนถึงการจับคู่ให้ทั้งสองฝ่ายได้พบกัน",
    alt: "เว็บไซต์จองบริการทำความสะอาดบ้าน Bluuu",
  },
  cdio2021: {
    description:
      "เว็บไซต์การประชุมวิชาการนานาชาติ CDIO 2021 ด้านวิศวศึกษา ซึ่งจัดขึ้นที่จุฬาลงกรณ์มหาวิทยาลัย รวบรวมข้อมูลและข่าวสารของการประชุม",
    alt: "เว็บไซต์การประชุมวิชาการนานาชาติ CDIO ครั้งที่ 17",
  },
};

const projects: WorkCard[] = draft.projects.map((project) => {
  const copy = projectCopy[project.id];
  if (!copy) return project;
  return {
    ...project,
    description: copy.description,
    image: project.image && { ...project.image, alt: copy.alt },
  };
});

/** Thai copy. Names, links, and images come from the English content. */
export const th: DraftContent = {
  ...draft,
  skipToContent: "ข้ามไปยังเนื้อหา",
  menu: "เมนู",
  close: "ปิด",
  workLink: "ผลงาน",
  contactLink: "ติดต่อ",
  languageCode: "TH",
  languageSwitch: "TH เปลี่ยนเป็นภาษาอังกฤษ",
  navLabel: "เมนูหลัก",
  themeToggle: "สว่าง / มืด",
  themeLight: "สว่าง",
  themeDark: "มืด",
  switchToLight: "เปลี่ยนเป็นโหมดสว่าง",
  switchToDark: "เปลี่ยนเป็นโหมดมืด",
  heroLine: "คุณปรารถนาสิ่งใด?",
  delivery: ["ค้นหา", "กำหนดโจทย์", "ออกแบบ", "พัฒนา", "ส่งมอบ"],
  intro:
    "หน้าจอที่เข้าใจง่าย ระบบที่ไว้ใจได้ และกระบวนการออกแบบที่เริ่มจากความต้องการที่แท้จริง ผสานความสะดวกในการใช้งาน ความเรียบร้อยของงาน และแผนงานที่ชัดเจน พร้อมประสานให้ทีมและลูกค้าเข้าใจตรงกันได้อย่างคล่องแคล่วทั้งภาษาไทยและภาษาอังกฤษ",
  processTitle: "ขั้นตอนการทำงาน",
  processAccent: "การทำงาน",
  steps: [
    { number: "01", title: "ค้นหา", detail: "วิจัยผู้ใช้" },
    { number: "02", title: "กำหนดโจทย์", detail: "วางโฟลว์และโครงสร้างระบบ" },
    { number: "03", title: "ออกแบบ", detail: "ออกแบบและทำต้นแบบใน Figma" },
    { number: "04", title: "พัฒนา", detail: "พัฒนาทั้งฟรอนต์เอนด์และแบ็กเอนด์" },
    { number: "05", title: "ส่งมอบ", detail: "จากระบบทดสอบสู่การใช้งานจริง" },
  ],
  researchLine: "งานวิจัยนำทาง",
  researchLineEnd: "วิศวกรรมสานต่อจนสำเร็จ",
  researchSub: "งานวิจัย UX ควบคู่กับการพัฒนาด้วย Vue, React, TypeScript และ GoLang",
  skills: [
    {
      label: "การออกแบบ",
      title: "UX/UI",
      description: "วิจัยผู้ใช้ วางโฟลว์ ทำไวร์เฟรมและต้นแบบ ทดสอบการใช้งาน และออกแบบด้วย Figma",
    },
    {
      label: "ฟรอนต์เอนด์",
      title: "Vue และ React",
      description: "Vue 3, React, Next.js, TypeScript และระบบคอมโพเนนต์",
    },
    {
      label: "แบ็กเอนด์",
      title: "GoLang, Node.js",
      description: "REST API, JWT, ล็อกอินผ่านโซเชียลด้วย OAuth, PostgreSQL และ MySQL",
    },
    {
      label: "การขึ้นระบบ",
      title: "คลาวด์และ CI",
      description: "AWS, Docker, Kubernetes และ GitHub Actions",
    },
  ],
  workTitle: "ผลงานเด่น",
  carousel: {
    action: "ดูผลงาน",
    previous: "ผลงานก่อนหน้า",
    next: "ผลงานถัดไป",
    empty: "ยังไม่มีผลงานในหมวดนี้",
    role: "ภาพสไลด์หมุน",
    slideRole: "สไลด์",
    hint: "ใช้ปุ่มลูกศรซ้ายและขวาเพื่อเลื่อนดู",
    of: "จาก",
    newTab: "เปิดในแท็บใหม่",
  },
  filters: [
    { id: "all", label: "ทั้งหมด" },
    { id: "ux", label: "UX และงานวิจัย" },
    { id: "fullstack", label: "เว็บ Full-Stack" },
  ],
  projects,
  aboutTitle: "เกี่ยวกับฉัน",
  aboutMeta: "ประสบการณ์กว่า 4 ปี · ปริญญาโท UX Design · กรุงเทพฯ",
  aboutBio:
    "วิศวกรซอฟต์แวร์ Full-Stack และนักวางกลยุทธ์ UX ที่มีประสบการณ์มากกว่า 4 ปีในสาย FinTech, B2B SaaS, Marketplace และเทคโนโลยีเชิงสร้างสรรค์ ถนัด Vue.js, React.js, TypeScript และ GoLang/Node.js สำเร็จการศึกษาระดับปริญญาโท MSc in User Experience Design (Merit) จาก University of Portsmouth",
  aboutPhotos: [
    {
      ...draft.aboutPhotos[0],
      alt: "Raphatsak สวมชุดครุยและหมวกรับปริญญา ถือม้วนปริญญาบัตรริมน้ำ โดยมีหอคอย Spinnaker Tower อยู่ด้านหลัง",
    },
    {
      ...draft.aboutPhotos[1],
      alt: "Raphatsak สวมชุดครุย ถือหมวกรับปริญญา ยืนหน้ารูปปั้นด้านนอกอาคาร Guildhall",
    },
  ],
  contactMap: {
    embedUrl: draft.contactMap.embedUrl.replace("hl=en", "hl=th"),
    label: "ดินแดง กรุงเทพฯ 10400",
    title: "แผนที่เขตดินแดง กรุงเทพฯ 10400",
  },
  bangkokTitle: ["ประจำอยู่ที่กรุงเทพฯ", "พร้อมร่วมงานทั่วไทยและทำงานทางไกล"],
  coversLabel: "ขอบเขตงานที่ดูแล",
  covers: [
    {
      title: "วิจัย UX และออกแบบหน้าจอ",
      detail: "สร้างเพอร์โซนา วางโฟลว์ ทำต้นแบบใน Figma และทดสอบการใช้งาน",
    },
    {
      title: "พัฒนาผลิตภัณฑ์แบบ Full-Stack",
      detail: "ฟรอนต์เอนด์ด้วย Vue หรือ React และเซอร์วิสด้วย GoLang หรือ Node",
    },
    {
      title: "ระบบยืนยันตัวตนและการชำระเงิน",
      detail: "JWT, ล็อกอินผ่านโซเชียลด้วย OAuth และระบบรับชำระเงินออนไลน์",
    },
    {
      title: "สื่อสร้างสรรค์",
      detail: "RPS EST.1997, WooferLab งานดนตรีและโมชันกราฟิก",
    },
  ],
  piecesTitle: "จากโจทย์สู่ผลิตภัณฑ์ที่ใช้งานได้จริง",
  piecesSub: "สี่ผลงาน สี่รูปแบบที่แตกต่างกัน",
  details: [
    {
      label: "AURA",
      title: "ผลงานวิจัย",
      description: "คอนเซปต์เครื่องเล่นสื่อ AI แบบพกพาเพื่อสุขภาวะ ได้คะแนนแนวโน้มการบอกต่อ 3.84 จาก 4",
    },
    {
      label: "FINEMA",
      title: "แดชบอร์ดติดตามระบบ",
      description: "แบ่งสิทธิ์ผู้ใช้เป็นผู้ดูแลระบบ ลูกค้าองค์กร และผู้ใช้ทั่วไป ลดเวลาโหลดลง 40%",
    },
    {
      label: "VERSCAN",
      title: "บริหารจัดการทรัพย์สิน",
      description: "Vue.js, Node.js, PostgreSQL และ verscan.com",
    },
    {
      label: "BLUUU",
      title: "ระบบจับคู่และจองบริการ",
      description: "ล็อกอินได้ทั้งภาษาไทยและอังกฤษ ชำระเงินผ่าน Pay Solutions และแจ้งเตือนผ่าน LINE ดูได้ที่ bluuu.co/en",
    },
  ],
  finemaRole: ["Full Stack Developer ระดับกลาง กรุงเทพฯ", "กุมภาพันธ์ 2022 – ธันวาคม 2023"],
  finemaDetail:
    "พัฒนาไมโครเซอร์วิสด้วย GoLang และแดชบอร์ด Vue 3 ที่กำหนดสิทธิ์ตามบทบาทผู้ใช้ พร้อมขึ้นระบบด้วย AWS, Docker และ CI/CD",
  houseRole: ["Full Stack Developer กรุงเทพฯ", "กันยายน 2020 – ธันวาคม 2022"],
  houseDetail: "ผลงานที่ร่วมพัฒนา ได้แก่ Verscan, Bluuu และ CDIO 2021",
  experienceTitle: "ประสบการณ์และการศึกษา",
  experience: [
    {
      name: "Finema",
      detail: "Full Stack Developer ระดับกลาง กรุงเทพฯ กุมภาพันธ์ 2022 – ธันวาคม 2023 ใช้ Vue 3, TypeScript, GoLang และ AWS",
      years: "2022–23",
    },
    {
      name: "House of Dev",
      detail: "Full Stack Developer กรุงเทพฯ กันยายน 2020 – ธันวาคม 2022 ร่วมพัฒนา Verscan, Bluuu และ CDIO 2021",
      years: "2020–22",
    },
    {
      name: "WooferLab",
      detail: "โปรดิวเซอร์เพลงและนักออกแบบสื่อสร้างสรรค์ กรุงเทพฯ มีนาคม 2023 – พฤษภาคม 2024 ปล่อยผลงานในนาม RPS EST.1997",
      years: "2023–24",
    },
    {
      name: "Portsmouth",
      detail: "ปริญญาโท MSc User Experience Design (Merit) จาก University of Portsmouth สำเร็จการศึกษาเมื่อ 8 ธันวาคม 2025",
      years: "2025",
    },
    {
      name: "สจล.",
      detail: "วท.บ. เทคโนโลยีสารสนเทศ แขนงเทคโนโลยีเครือข่ายและระบบ ปี 2015–2019",
      years: "2015–19",
    },
  ],
  contactTitle: "ติดต่อ",
  contactLocation: "กรุงเทพฯ ประเทศไทย (GMT+7)",
  alias: "ผลงานสร้างสรรค์ในนาม RPS EST.1997 · YouTube @RPS_rapper_",
  footerWrite: "ส่งอีเมลถึง raphatsak13@gmail.com",
  footerColumns: [
    { title: "ผลงาน", items: ["Aura", "Finema", "Verscan", "Bluuu"] },
    { title: "เกี่ยวกับฉัน", items: ["ขั้นตอนการทำงาน", "ประสบการณ์", "การศึกษา", "ติดต่อ"] },
    { title: "ที่ตั้ง", items: ["กรุงเทพฯ ประเทศไทย", "GMT+7", "ภาษาไทยและภาษาอังกฤษ"] },
  ],
  footerNote: "เว็บไซต์ตัวอย่างงานออกแบบ ยังไม่ใช่พอร์ตโฟลิโอฉบับจริง ธีมเครื่องลายคราม ธันวาคม 2026",
};
