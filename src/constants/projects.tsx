export type ProjectLinkType = {
  github: string;
  publishLink?: string;
  demoVideo?: string;
  blog?: string;
  notion: string;
};
export type ProjectLinkKey = keyof ProjectLinkType;
export type ProjectDetailType = {
  title: string;
  subtitle: string;
  isActive: boolean;
  startPeriod: string;
  endPeriod: string;
  teamSize: number;
  links: ProjectLinkType;
  skills: string[];
  projectImage: string;
};

export const PROJECTS: ProjectDetailType[] = [
  {
    title: "SNOROSE",
    subtitle: "숙명여자대학교 학생 커뮤니티 사이트",
    isActive: true,
    startPeriod: "2024.03",
    endPeriod: "현재",
    teamSize: 8,
    links: {
      github: "https://github.com/snorose/snorose-front",
      publishLink: "https://www.snorose.com/",
      blog: "https://capprojectfactory.tistory.com/category/%EC%9B%B9%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8/%EC%8A%A4%EB%85%B8%EB%A1%9C%EC%A6%88",
      notion: "44020e9e-d98f-80be-aecb-f7e41286b227",
    },
    skills: ["React", "JavaScript", "Swiper", "Storybook", "CSS Modules"],
    projectImage: "/images/projects/snorose.png",
  },
  {
    title: "BrailleEbook",
    subtitle: "시각 장애인을 위한 이북, 점자이북",
    isActive: false,
    startPeriod: "2025.05",
    endPeriod: "2026.02",
    teamSize: 3,
    links: {
      github: "https://github.com/Braille-Ebook",
      publishLink:
        "https://drive.google.com/file/d/1twwN7oRo2nR3UZX5KLLATxIuhNbcQFbY/view",
      blog: "https://capprojectfactory.tistory.com/category/%EC%9B%B9%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8/%EC%A1%B8%EC%9E%91",
      demoVideo: "https://www.youtube.com/watch?v=CrAolzJ-lkc",
      notion: "44020e9e-d98f-80da-bd91-d8131bec30df",
    },
    skills: [
      "React",
      "React Native",
      "JavaScript",
      "TypeScript",
      "Swiper",
      "Express",
      "nodemailer",
      "passport",
      "prettier",
      "axios",
      "pdfjs-dist",
      "MySQL",
      "sequelize",
      "Android",
    ],
    projectImage: "/images/projects/brailleebook.jpg",
  },
  {
    title: "SNACK",
    subtitle: "원스톱 간식 구매 관리 솔루션 웹사이트",
    isActive: true,
    startPeriod: "2026.08",
    endPeriod: "2026.10",
    teamSize: 7,
    links: {
      github: "https://github.com/quothraven1122/13-2-snack-fe",
      publishLink: "https://snack.storystore.cloud/",
      blog: "https://capprojectfactory.tistory.com/category/%EC%9B%B9%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8/%EC%BD%94%EB%93%9C%EC%9E%87",
      notion: "44020e9e-d98f-8056-92e2-f86d9ef051d3",
    },
    skills: ["Next.js", "TypeScript", "Express"],
    projectImage: "/images/projects/snack.png",
  },
  {
    title: "Haeksim",
    subtitle: "필기 PDF에서 학습 요약 숏폼으로",
    isActive: false,
    startPeriod: "2025.11",
    endPeriod: "2025.12",
    teamSize: 3,
    links: {
      github: "https://github.com/Haeksim/Haeksim_Noonsongi",
      demoVideo: "https://youtu.be/WzeuTtp_xtg",
      notion: "44020e9e-d98f-8067-b7e7-d9e94aa64fd9",
    },
    skills: ["React", "Gemini API"],
    projectImage: "/images/projects/haeksim.png",
  },
  {
    title: "SNAKE",
    subtitle: "2P 뱀 게임",
    isActive: true,
    startPeriod: "2026.08",
    endPeriod: "2026.10",
    teamSize: 1,
    links: {
      github: "https://github.com/quothraven1122/javascript-snake-game",
      publishLink: "https://javascript-snake-game-snake.vercel.app/",
      blog: "https://capprojectfactory.tistory.com/82",
      notion: "44020e9e-d98f-805d-b950-d17ceaf4dd6f",
    },
    skills: ["React", "Express", "Websocket"],
    projectImage: "/images/projects/snake.png",
  },
];
