export type ProfileType = {
  title: string;
  text: string;
  link?: string;
};

export type TechStackType = {
  title: string;
  text: string[];
};

export type CertificationType = {
  title: string;
  text: string;
  link?: string;
};

export const PROFILE: ProfileType[] = [
  {
    title: "Email",
    text: "mnevermore1122@gmail.com",
    link: "mnevermore1122@gmail.com",
  },
  {
    title: "Github",
    text: "https://github.com/quothraven1122",
    link: "https://github.com/quothraven1122",
  },
  {
    title: "Blog",
    text: "https://mnevermore1122.tistory.com",
    link: "https://mnevermore1122.tistory.com",
  },
];

export const TECHSTACK: TechStackType[] = [
  {
    title: "Language",
    text: ["TypeScript", "JavaScript", "Python", "Kotlin", "Java", "C"],
  },
  {
    title: "Frontend",
    text: ["React", "Next.js"],
  },
  {
    title: "Backend",
    text: ["Express", "MySQL", "PostgreSQL", "Prisma"],
  },
];

export const CERTIFICATIONS: CertificationType[] = [
  {
    title: "정보처리기사",
    text: "2026.09.11",
    link: "/pdfs/EngineerInfoProcessing.pdf",
  },
  {
    title: "SQLD",
    text: "2026.09.11",
    link: "/pdfs/English.pdf",
  },
  {
    title: "TOEIC - 990",
    text: "2026.02.28",
    link: "/pdfs/English.pdf",
  },
  {
    title: "OPIC - IH",
    text: "2026.09.05",
    link: "/pdfs/English.pdf",
  },
];
