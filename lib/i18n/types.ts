import type { TypeSegment } from "@/components/typewriter";
import type { Company, ProjectTitle, SkillGroup } from "@/lib/data";
import type { SectionName } from "@/lib/types";

export type Locale = "en" | "ar";

export type SendEmailError = "invalidEmail" | "invalidMessage" | "sendFailed";

// Plain data only: a server layout passes it to client components.
export type Dictionary = {
  locale: Locale;
  dir: "ltr" | "rtl";
  path: string;
  meta: {
    title: string;
    description: string;
    siteName: string;
    jobTitle: string;
    ogLocale: string;
    ogImage: string;
    ogImageAlt: string;
  };
  /** Link to the same page in the other language, written in that language. */
  otherLanguage: { locale: Locale; path: string; short: string; label: string };
  /** Company names as shown on the page. Projects share them. */
  companies: Record<Company, string>;
  nav: { label: string; sections: Record<SectionName, string> };
  intro: {
    headline: TypeSegment[];
    portraitAlt: string;
    contact: string;
    downloadCv: string;
  };
  about: { heading: string; story: TypeSegment[] };
  projects: {
    heading: string;
    /** "{title}" is replaced with the project's name. */
    screenshotAlt: string;
    items: Record<ProjectTitle, { type: string; description: string }>;
  };
  skills: {
    heading: string;
    groups: Record<SkillGroup, string>;
    courses: string;
    thisWebsite: string;
  };
  experience: {
    heading: string;
    items: Record<
      Company,
      {
        title: string;
        location: string;
        date: string;
        description: string[];
      }
    >;
  };
  contact: {
    heading: string;
    lead: string;
    phone: string;
    email: string;
    callMe: string;
    emailMe: string;
    copyPhone: string;
    copyEmail: string;
    copied: string;
    copyFailed: string;
    yourEmail: string;
    yourMessage: string;
    send: string;
    sentTitle: string;
    sentBody: string;
    sendAnother: string;
    offline: string;
    errors: Record<SendEmailError, string>;
  };
  footer: {
    rights: string;
    nameNote: string;
    aboutLabel: string;
    about: string;
  };
  darkTheme: string;
};
