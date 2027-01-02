import type { Dictionary } from "./types";

const strong = "font-semibold";

const en: Dictionary = {
  locale: "en",
  dir: "ltr",
  path: "/",
  meta: {
    title: "Mustafa Elmoussel | Senior Full-Stack Engineer",
    description:
      "Mustafa Elmoussel is a senior full-stack engineer with 6+ years building fintech and e-commerce products with TypeScript, Next.js, React Native and Node.js.",
    siteName: "Mustafa Elmoussel",
    jobTitle: "Senior Full-Stack Engineer",
    ogLocale: "en_US",
    ogImage: "/og-en.png",
    ogImageAlt: "Mustafa Elmoussel, Senior Full-Stack Engineer",
  },
  otherLanguage: { locale: "ar", path: "/ar", short: "ع", label: "العربية" },
  companies: {
    Ebra: "Ebra",
    Barakah: "Barakah",
    FinFlx: "FinFlx",
    Sonbol: "Sonbol",
    WinFi: "WinFi",
    Valoro: "Valoro",
  },
  nav: {
    label: "Main",
    sections: {
      Home: "Home",
      About: "About",
      Projects: "Projects",
      Skills: "Skills",
      Experience: "Experience",
      Contact: "Contact",
    },
  },
  intro: {
    headline: [
      "Hello, I'm Mustafa Elmoussel.\nI'm a Senior ",
      { text: "Full-Stack", className: "whitespace-nowrap" },
      " Engineer\n",
      {
        text: "I enjoy building sites & apps",
        className:
          "mt-5 block text-xl font-medium leading-normal tracking-normal sm:text-2xl",
      },
    ],
    portraitAlt: "Portrait of Mustafa Elmoussel",
    contact: "Contact me here",
    downloadCv: "Download CV",
  },
  about: {
    heading: "About me",
    story: [
      "After graduating with a degree in ",
      { text: "Accounting and Business Management", className: strong },
      ", I decided to pursue my passion for programming. I enrolled in a coding bootcamp and learned ",
      { text: "full-stack web development", className: strong },
      ". My favorite part of programming is the problem-solving aspect. I love the feeling of finally figuring out a solution to a problem. My core stack is ",
      {
        text: "TypeScript, Next.js, React Native and Node.js",
        className: strong,
      },
      ". I have 6+ years of experience building fintech and e-commerce products across web, mobile and backend, and I'm currently building an ",
      { text: "AI-driven debt collection platform", className: strong },
      ". I am always looking to learn new technologies.",
      "\n\nWhen I'm not coding, I enjoy playing video games 🎮, watching movies 📺, watching football matches ⚽, and playing it also 💪. I also enjoy ",
      { text: "reading new books 📚", className: strong },
      ".",
    ],
  },
  projects: {
    heading: "My projects",
    screenshotAlt: "{title} screenshot",
    items: {
      Ebra: {
        type: "Fintech",
        description:
          "AI-driven debt collection platform offering discounted settlements and instalments.",
      },
      Barakah: {
        type: "Food Tech",
        description:
          "Food-rescue app selling surplus meals from 5,000+ restaurants and cafés at up to 70% off.",
      },
      FinFlx: {
        type: "Fintech",
        description:
          "Gratuity management for UAE companies, with a mobile app for employee savings and investments.",
      },
      Sonbol: {
        type: "E-commerce",
        description:
          "Fashion shopping app for women and children in Saudi Arabia, with 50K+ downloads.",
      },
      WinFi: {
        type: "Networking",
        description:
          "WiFi management platform",
      },
    },
  },
  skills: {
    heading: "My skills",
    groups: {
      Languages: "Languages",
      Web: "Web",
      Mobile: "Mobile",
      Backend: "Backend",
      "Payments & identity": "Payments & identity",
      "AI & automation": "AI & automation",
      Infrastructure: "Infrastructure",
    },
    courses: "Courses",
    thisWebsite: "This website",
  },
  experience: {
    heading: "My experience",
    items: {
      Ebra: {
        title: "Senior Full-Stack Engineer",
        location: "@Ebra",
        date: "Nov 2025 – Present",
        description: [
          "Build full-stack features for an AI debt collection platform using Next.js, tRPC, Express, Drizzle and AlloyDB.",
          "Work on rule-based collection automation and productivity dashboards for collections teams.",
          "Integrate AI voice agents that automate debtor outreach.",
          "Debug Kubernetes pods and logs for Dockerized services on AWS and GCP.",
        ],
      },
      Barakah: {
        title: "Senior Software Engineer",
        location: "@Barakah, Saudi",
        date: "Sep 2024 – Nov 2025",
        description: [
          "Led React Native/Expo development of an e-commerce app with 2M+ users.",
          "Built a fully dynamic, paginated home screen with 15+ section variants.",
          "Used Sentry to find and fix crashes, reaching a 99% crash-free rate, and added Mixpanel analytics.",
        ],
      },
      FinFlx: {
        title: "Frontend & Mobile Apps Software Engineer",
        location: "@FinFlx (YC W22), Dubai",
        date: "Oct 2022 – Sep 2024",
        description: [
          "Led development of web and mobile apps in Next.js, React and React Native.",
          "Built a React Native app from scratch to release, where employees manage their gratuity and open savings and investment accounts.",
          "Automated testing and App Store and Google Play releases with CI/CD, plus CodePush updates via App Center.",
          "Maintained the Next.js dashboard companies use to manage employee gratuity and other HR tasks.",
        ],
      },
      Sonbol: {
        title: "Mobile Apps Developer",
        location: "@Dar Sonbol Co. Ltd.",
        date: "Jul 2022 – May 2023 (Contract)",
        description: [
          "Built version 2 of the Sonbol fashion e-commerce app (50K+ downloads) with React Native, TypeScript, React Query and GraphQL.",
          "Developed and integrated main features like Maps, Apple Pay, card payments, Tabby and Tamara, resulting in a 35% increase in mobile sales.",
          "Released the app on the App Store and Google Play.",
        ],
      },
      WinFi: {
        title: "Frontend Developer",
        location: "@WinFi, Cairo",
        date: "Jan 2022 – Jun 2022 (Part-time)",
        description: [
          "Built a web app with React, TypeScript and React Query.",
          "Tested customer-facing prototypes for usability and accessibility before release.",
        ],
      },
      Valoro: {
        title: "Frontend Developer | Mobile Apps Developer",
        location: "@Valoro, Cairo",
        date: "Nov 2020 – Oct 2022",
        description: [
          "Delivered multiple client projects across web, iOS and Android using React, Next.js, React Native and TypeScript.",
          "Imam, e-learning app: built a React Native app connecting teachers and students, with chat, audio, groups, payments and subscriptions.",
          "Freelance Tool, blockchain job platform: built the client app from concept to launch with React, TypeScript, Firebase, Pusher and Web3.js.",
        ],
      },
    },
  },
  contact: {
    heading: "Contact me",
    lead: "Call me, email me, or send a message with the form.",
    phone: "Phone",
    email: "Email",
    callMe: "Call me",
    emailMe: "Email me",
    copyPhone: "Copy phone number",
    copyEmail: "Copy email address",
    copied: "Copied",
    copyFailed: "Couldn't copy. Please copy it by hand:",
    yourEmail: "Your email",
    yourMessage: "Your message",
    send: "Send message",
    sentTitle: "Email sent successfully",
    sentBody: "Thank you for your message. I'll get back to you soon.",
    sendAnother: "Send another email",
    offline:
      "Your message wasn't sent. Check your connection and try again.",
    errors: {
      invalidEmail: "Invalid sender email",
      invalidMessage: "Invalid message",
      sendFailed:
        "Your message wasn't sent. Please try again, or email me directly.",
    },
  },
  footer: {
    rights: "© 2026 Mustafa Elmoussel. All rights reserved.",
    nameNote:
      "Mustafa Elmoussel (مصطفى الموصل), also spelled Mostafa Elmosel.",
    aboutLabel: "About this website:",
    about:
      "built with React & Next.js (App Router & Server Actions), TypeScript, Tailwind CSS, Framer Motion, React Email & Resend, Vercel hosting.",
  },
  darkTheme: "Dark theme",
};

export default en;
