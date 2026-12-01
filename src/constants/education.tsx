type ListItemType = {
  list: React.ReactNode;
  children?: ListItemType[];
};
export type ContentType = {
  title: string;
  subtitle: string;
  status: string;
  startPeriod: string;
  endPeriod: string;
  content: ListItemType[];
  skills: string[];
};

export const EDUCATION: ContentType[] = [
  {
    title: "숙명여자대학교",
    subtitle: "주전공 컴퓨터과학전공 / 부전공 영어영문학과",
    status: "졸업 예정",
    startPeriod: "2022.03",
    endPeriod: "2027.02",
    content: [
      {
        list: (
          <p>
            <span className="font-semibold">
              프로그래밍 및 소프트웨어 개발:
            </span>
            Python, C, JavaScript, Java, Kotlin 등을 활용한 프로그래밍 기초와
            객체지향 프로그래밍, 소프트웨어 개발 방법론 학습
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">자료구조 및 알고리즘:</span>
            자료구조, 알고리즘 설계 및 문제 해결 기법 학습
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">데이터베이스:</span>
            데이터베이스 설계, SQL 활용, 데이터 모델링 및 데이터 관리 기법 학습
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">웹 및 앱 개발:</span>웹 시스템 설계,
            웹 프로그래밍, 모바일 소프트웨어 개발 및 애플리케이션 구현 학습
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">컴퓨터 시스템:</span>
            컴퓨터 구조, 운영체제, 임베디드 시스템 및 컴퓨터 네트워크의 구조와
            동작 원리 학습
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">클라우드 및 최신 기술:</span>
            클라우드 시스템, 가상화, AI 관련 기술 및 컴퓨팅 환경에 대한 이해
          </p>
        ),
      },
    ],
    skills: [
      "Python",
      "C",
      "JavaScript",
      "Java",
      "Kotlin",
      "Firebase",
      "자료구조",
      "알고리즘",
      "SQL",
      "Database",
      "Web Development",
      "Mobile Development",
      "Computer Architecture",
      "Operating Systems",
      "Computer Networks",
      "Embedded Systems",
      "Cloud Computing",
      "Virtualization",
      "AI",
    ],
  },
  {
    title: "코드잇 스프린트 클라우드 기반 풀스택 엔지니어 부트캠프",
    subtitle: "풀스택 13기",
    status: "수료",
    startPeriod: "2026.03",
    endPeriod: "2026.10",
    content: [
      {
        list: (
          <p>
            <span className="font-semibold">Frontend Development:</span>
            HTML, CSS, Vanilla JavaScript 기반 웹 개발 및 React를 활용한
            컴포넌트 기반 UI 구현, Next.js를 활용한 웹 애플리케이션 개발
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">TypeScript:</span>
            타입 시스템을 활용한 안정적인 코드 작성 및 타입 기반 개발
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">Backend Development:</span>
            Node.js와 Express 기반 서버 구축, REST API 설계 및 구현
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">Database:</span>
            PostgreSQL 데이터베이스 설계, Prisma ORM을 활용한 데이터 모델링 및
            데이터 관리
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">Fullstack Development</span>
            프런트엔드와 백엔드 간 API 연동, 데이터 흐름 및 전체 서비스 구조
            이해
          </p>
        ),
      },
      {
        list: (
          <p>
            <span className="font-semibold">Project Development</span>
            학습한 기술을 실제 팀 프로젝트 SNACK에 적용하고 기능 구현 및 서비스
            개발 경험
          </p>
        ),
      },
    ],
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "REST API",
      "Git",
      "GitHub",
      "Jest",
    ],
  },
];
