import ebra from "@/public/ebra.png";
import barakah from "@/public/barakah.png";
import sonbol from "@/public/sonbol.png";
import finflx from "@/public/finflx.png";
import winfi from "@/public/winfi.png";

// Text that gets translated lives in lib/i18n.

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const contactInfo = {
  email: "mustafa@elmoussel.com",
  phone: "+201110606934",
  phoneDisplay: "+20 111 060 6934",
} as const;

export const experiencesData = [
  {
    company: "Ebra",
    companySite: "https://www.linkedin.com/company/ebra-ai/",
  },
  {
    company: "Barakah",
    companySite: "https://www.linkedin.com/company/barakahapp/",
  },
  {
    company: "FinFlx",
    companySite: "https://www.linkedin.com/company/finflx",
  },
  {
    company: "Sonbol",
    companySite: "https://darsonbol.com/",
  },
  {
    company: "WinFi",
    companySite: "https://www.linkedin.com/company/winfi",
  },
  {
    company: "Valoro",
    companySite: "https://www.linkedin.com/company/valoro-xyz",
  },
] as const;

export const projectsData = [
  {
    title: "Ebra",
    tags: [
      "Next.js",
      "tRPC",
      "Express.js",
      "Drizzle ORM",
      "AlloyDB",
      "AI Voice Agents",
    ],
    imageUrl: ebra,
  },
  {
    title: "Barakah",
    tags: ["React Native", "Expo", "Mixpanel", "Sentry"],
    imageUrl: barakah,
  },
  {
    title: "FinFlx",
    tags: [
      "React Native",
      "Next.js",
      "TypeScript",
      "React Query",
      "Online Banking",
      "SumSub",
      "LogRocket",
      "CI/CD",
    ],
    imageUrl: finflx,
  },
  {
    title: "Sonbol",
    tags: [
      "React Native",
      "TypeScript",
      "React Navigation",
      "Context API",
      "React Query",
      "GraphQL",
      "Apple Pay",
      "Tabby",
      "Tamara",
    ],
    imageUrl: sonbol,
  },
  {
    title: "WinFi",
    tags: ["React", "TypeScript", "React Router Dom", "MUI", "React Query"],
    imageUrl: winfi,
  },
] as const;

export type Company = (typeof experiencesData)[number]["company"];

export type ProjectTitle = (typeof projectsData)[number]["title"];

// Where a skill was used, revealed when its pill expands. A company can carry a note,
// e.g. "Barakah (NativeWind)".
export type SkillSource = Company | `${Company} (${string})` | "Courses" | "This website";

export type Skill = { name: string; usedAt?: readonly SkillSource[] };

const everyCompany = experiencesData.map(({ company }) => company);

export type SkillGroup =
  | "Languages"
  | "Web"
  | "Mobile"
  | "Backend"
  | "Payments & identity"
  | "AI & automation"
  | "Infrastructure";

export const skillsData: readonly {
  group: SkillGroup;
  skills: readonly Skill[];
}[] = [
  {
    group: "Languages",
    skills: [
      { name: "TypeScript", usedAt: everyCompany },
      { name: "JavaScript", usedAt: everyCompany },
      { name: "SQL", usedAt: ["Ebra"] },
      { name: "HTML", usedAt: ["Ebra", "FinFlx", "WinFi", "Valoro"] },
      { name: "CSS", usedAt: ["Ebra", "FinFlx", "WinFi", "Valoro"] },
    ],
  },
  {
    group: "Web",
    skills: [
      { name: "React", usedAt: ["Ebra", "FinFlx", "WinFi", "Valoro"] },
      { name: "Next.js", usedAt: ["Ebra", "FinFlx", "Valoro"] },
      { name: "Server Actions", usedAt: ["This website"] },
      { name: "React Query", usedAt: ["FinFlx", "Sonbol", "WinFi"] },
      { name: "Redux Toolkit", usedAt: ["Valoro"] },
      {
        name: "Context API",
        usedAt: ["Barakah", "FinFlx", "Sonbol", "Valoro"],
      },
      { name: "Tailwind CSS", usedAt: ["Ebra", "Barakah (NativeWind)"] },
    ],
  },
  {
    group: "Mobile",
    skills: [
      {
        name: "React Native",
        usedAt: ["Barakah", "FinFlx", "Sonbol", "Valoro"],
      },
      { name: "Expo", usedAt: ["Barakah"] },
      {
        name: "New Architecture (JSI, TurboModules, Fabric)",
        usedAt: ["Barakah"],
      },
      {
        name: "React Navigation",
        usedAt: ["Barakah", "FinFlx", "Sonbol", "Valoro"],
      },
      {
        name: "Deep & Universal Linking",
        usedAt: ["Barakah", "FinFlx", "Sonbol", "Valoro"],
      },
      {
        name: "Firebase Cloud Messaging",
        usedAt: ["Barakah", "FinFlx", "Sonbol", "Valoro"],
      },
      { name: "Maps", usedAt: ["Barakah", "Sonbol"] },
      { name: "OTA Updates (CodePush)", usedAt: ["Barakah", "FinFlx"] },
      {
        name: "App Store & Google Play Releases",
        usedAt: ["Barakah", "FinFlx", "Sonbol", "Valoro"],
      },
    ],
  },
  {
    group: "Backend",
    skills: [
      { name: "Node.js", usedAt: ["Ebra"] },
      { name: "Express.js", usedAt: ["Ebra"] },
      { name: "Nest.js", usedAt: ["Courses"] },
      { name: "tRPC", usedAt: ["Ebra"] },
      { name: "REST APIs", usedAt: ["Ebra"] },
      { name: "GraphQL", usedAt: ["Sonbol"] },
      { name: "WebSockets", usedAt: ["Valoro"] },
      { name: "Drizzle ORM", usedAt: ["Ebra"] },
      { name: "PostgreSQL", usedAt: ["Ebra"] },
      { name: "AlloyDB", usedAt: ["Ebra"] },
      {
        name: "Firestore & Realtime Database",
        usedAt: ["Ebra", "Barakah", "FinFlx", "Valoro"],
      },
      { name: "Microservices", usedAt: ["Courses"] },
    ],
  },
  {
    group: "Payments & identity",
    skills: [
      { name: "Payments (Apple Pay, Tabby, Tamara)", usedAt: ["Barakah", "Sonbol"] },
      { name: "KYC (SumSub)", usedAt: ["FinFlx"] },
    ],
  },
  {
    group: "AI & automation",
    skills: [
      { name: "AI Voice Agents", usedAt: ["Ebra"] },
      { name: "Workflow Automation", usedAt: ["Ebra"] },
    ],
  },
  {
    group: "Infrastructure",
    skills: [
      { name: "Docker", usedAt: ["Ebra", "FinFlx"] },
      { name: "Kubernetes", usedAt: ["Ebra"] },
      { name: "AWS", usedAt: ["Ebra"] },
      { name: "GCP", usedAt: ["Ebra"] },
      { name: "CI/CD", usedAt: ["Ebra", "Barakah", "FinFlx"] },
      { name: "Automated Testing", usedAt: ["FinFlx"] },
      { name: "Git", usedAt: everyCompany },
      { name: "Sentry", usedAt: ["Barakah", "FinFlx"] },
      { name: "Mixpanel", usedAt: ["Barakah", "FinFlx"] },
    ],
  },
];
