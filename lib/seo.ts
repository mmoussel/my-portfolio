import type { Metadata } from "next";
import { contactInfo, skillsData } from "./data";
import type { Dictionary } from "./i18n/types";
import { profileLinks, siteUrl } from "./site";

export function buildMetadata({ meta, path }: Dictionary): Metadata {
  const image = {
    url: meta.ogImage,
    width: 1200,
    height: 630,
    alt: meta.ogImageAlt,
  };

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: meta.siteName, url: siteUrl }],
    alternates: {
      canonical: path,
      languages: { en: "/", ar: "/ar", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: meta.siteName,
      title: meta.title,
      description: meta.description,
      locale: meta.ogLocale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    // "cover" is what gives env(safe-area-inset-*) real values.
    viewport: { width: "device-width", initialScale: 1, viewportFit: "cover" },
    // Matches the header. The theme context updates it when dark is on.
    themeColor: "#ffffff",
  };
}

// Both pages describe one person, so they share the same @id.
export function buildJsonLd({ locale, meta, path }: Dictionary) {
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const pageUrl = new URL(path, siteUrl).href;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: "Mustafa Elmoussel",
        alternateName: "مصطفى الموصل",
        inLanguage: ["en", "ar"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Mustafa Elmoussel",
        // The ways people spell the name when they search for it.
        alternateName: [
          "مصطفى الموصل",
          "Mostafa Elmosel",
          "Mostafa Elmoussel",
          "Mustafa Elmosel",
          "Mustafa El Moussel",
          "Mostafa El Mosel",
        ],
        givenName: "Mustafa",
        familyName: "Elmoussel",
        jobTitle: meta.jobTitle,
        description: meta.description,
        url: `${siteUrl}/`,
        image: `${siteUrl}/avatar.png`,
        email: `mailto:${contactInfo.email}`,
        sameAs: Object.values(profileLinks),
        worksFor: {
          "@type": "Organization",
          name: "Ebra",
          sameAs: "https://www.linkedin.com/company/ebra-ai/",
        },
        knowsLanguage: ["en", "ar"],
        knowsAbout: skillsData.flatMap(({ skills }) =>
          skills.map(({ name }) => name)
        ),
      },
    ],
  };
}
