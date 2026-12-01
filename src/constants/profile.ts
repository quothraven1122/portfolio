export type ProfileType = {
  title: string;
  text: string;
};

export type TechStackType = {
  title: string;
  text: string[];
};

export type ProjectType = {
  title: string;
  text: string;
};

export const PROFILE: ProfileType[] = [
  {
    title: "Email",
    text: "mnevermore1122@gmail.com",
  },
  {
    title: "Github",
    text: "https://github.com/quothraven1122",
  },
  {
    title: "Blog",
    text: "https://mnevermore1122.tistory.com",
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

export const PROJECTS: ProjectType[] = [
  {
    title: "SNOROSE",
    text: "2024.03.29 ~ 현재 (프런트엔드)",
  },
  {
    title: "SNACK",
    text: "2026.08.26 ~ 현재 (풀스택)",
  },
  {
    title: "BrailleEbook",
    text: "2025.05.14 ~ 2026.02.24 (풀스택 및 팀장)",
  },
  {
    title: "Haeksim",
    text: "2025.11.09 ~ 2025.12.18 (프런트엔드 및 AI 파이프라인 제작 참여)",
  },
  {
    title: "기타 개인 프로젝트들",
    text: "",
  },
];
