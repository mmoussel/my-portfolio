import ebra from "@/public/ebra.png";
import barakah from "@/public/barakah.png";
import sonbol from "@/public/sonbol.png";
import finflx from "@/public/finflx.png";
import winfi from "@/public/winfi.png";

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
    title: "Senior Full-Stack Engineer",
    company: "Ebra",
    location: "@Ebra",
    companySite: "https://www.linkedin.com/company/ebra-ai/",
    description: [
      "Build full-stack features for an AI debt collection platform using Next.js, tRPC, Express, Drizzle and AlloyDB.",
      "Work on rule-based collection automation and productivity dashboards for collections teams.",
      "Integrate AI voice agents that automate debtor outreach.",
      "Debug Kubernetes pods and logs for Dockerized services on AWS and GCP.",
    ],
    date: "Nov 2025 – Present",
  },
  {
    title: "Senior Software Engineer",
    company: "Barakah",
    location: "@Barakah, Saudi",
    companySite: "https://www.linkedin.com/company/barakahapp/",
    description: [
      "Led React Native/Expo development of an e-commerce app with 2M+ users.",
      "Built a fully dynamic, paginated home screen with 15+ section variants.",
      "Used Sentry to find and fix crashes, reaching a 99% crash-free rate, and added Mixpanel analytics.",
    ],
    date: "Sep 2024 – Nov 2025",
  },
  {
    title: "Frontend & Mobile Apps Software Engineer",
    company: "FinFlx",
    location: "@FinFlx (YC W22), Dubai",
    companySite: "https://www.linkedin.com/company/finflx",
    description: [
      "Led development of web and mobile apps in Next.js, React and React Native.",
      "Built a React Native app from scratch to release, where employees manage their gratuity and open savings and investment accounts.",
      "Automated testing and App Store and Google Play releases with CI/CD, plus CodePush updates via App Center.",
      "Maintained the Next.js dashboard companies use to manage employee gratuity and other HR tasks.",
    ],
    date: "Oct 2022 – Sep 2024",
  },
  {
    title: "Mobile Apps Developer",
    company: "Sonbol",
    location: "@Dar Sonbol Co. Ltd.",
    companySite: "https://darsonbol.com/",
    description: [
      "Built version 2 of the Sonbol fashion e-commerce app (50K+ downloads) with React Native, TypeScript, React Query and GraphQL.",
      "Developed and integrated main features like Maps, Apple Pay, card payments, Tabby and Tamara, resulting in a 35% increase in mobile sales.",
      "Released the app on the App Store and Google Play.",
    ],
    date: "Jul 2022 – May 2023 (Contract)",
  },
  {
    title: "Frontend Developer",
    company: "WinFi",
    location: "@WinFi, Cairo",
    companySite: "https://www.linkedin.com/company/winfi",
    description: [
      "Built a web app with React, TypeScript and React Query.",
      "Tested customer-facing prototypes for usability and accessibility before release.",
    ],
    date: "Jan 2022 – Jun 2022 (Part-time)",
  },
  {
    title: "Frontend Developer | Mobile Apps Developer",
    company: "Valoro",
    location: "@Valoro, Cairo",
    companySite: "https://www.linkedin.com/company/valoro-xyz",
    description: [
      "Delivered multiple client projects across web, iOS and Android using React, Next.js, React Native and TypeScript.",
      "Imam, e-learning app: built a React Native app connecting teachers and students, with chat, audio, groups, payments and subscriptions.",
      "Freelance Tool, blockchain job platform: built the client app from concept to launch with React, TypeScript, Firebase, Pusher and Web3.js.",
    ],
    date: "Nov 2020 – Oct 2022",
  },
] as const;

export const projectsData = [
  {
    title: "Ebra",
    type: "Fintech",
    description:
      "AI-driven debt collection platform offering discounted settlements and instalments.",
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
    type: "Food Tech",
    description:
      "Food-rescue app selling surplus meals from 5,000+ restaurants and cafés at up to 70% off.",
    tags: ["React Native", "Expo", "Mixpanel", "Sentry"],
    imageUrl: barakah,
  },
  {
    title: "FinFlx",
    type: "Fintech",
    description:
      "Gratuity management for UAE companies, with a mobile app for employee savings and investments.",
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
    type: "E-commerce",
    description:
      "Fashion shopping app for women and children in Saudi Arabia, with 50K+ downloads.",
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
    type: "Networking",
    description: "WiFi management platform",
    tags: ["React", "TypeScript", "React Router Dom", "MUI", "React Query"],
    imageUrl: winfi,
  },
] as const;

export type Company = (typeof experiencesData)[number]["company"];

// Where a skill was used, revealed when its pill expands. A company can carry a note,
// e.g. "Barakah (NativeWind)".
export type SkillSource = Company | `${Company} (${string})` | "Courses";

export type Skill = { name: string; usedAt?: readonly SkillSource[] };

const everyCompany = experiencesData.map(({ company }) => company);

export const skillsData: readonly {
  group: string;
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
