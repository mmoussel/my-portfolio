import React from "react";
import { Toaster } from "react-hot-toast";
import Background3D from "@/components/background-3d";
import Footer from "@/components/footer";
import Header from "@/components/header";
import LanguageLink from "@/components/language-link";
import ThemeSwitch from "@/components/theme-switch";
import ActiveSectionContextProvider from "@/context/active-section-context";
import DictionaryProvider from "@/context/dictionary-context";
import MotionProvider from "@/context/motion-provider";
import ThemeContextProvider from "@/context/theme-context";
import type { Dictionary } from "@/lib/i18n/types";
import { buildJsonLd } from "@/lib/seo";

// Light is the default. Only a saved choice turns dark on, before first paint.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

type SiteShellProps = {
  dictionary: Dictionary;
  /** Classes that define the font variables used in globals.css. */
  fontClassName: string;
  children: React.ReactNode;
};

// The whole document. Each language has its own root layout that renders this,
// so <html> gets the right lang and dir from the server.
export default function SiteShell({
  dictionary,
  fontClassName,
  children,
}: SiteShellProps) {
  const { locale, dir } = dictionary;

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${fontClassName} motion-safe:!scroll-smooth`}
      suppressHydrationWarning
    >
      {/* This renders inside a root layout, where <head> is the right element. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJsonLd(dictionary)),
          }}
        />
      </head>

      <body className="bg-ground text-ink relative">
        <Background3D />

        <DictionaryProvider dictionary={dictionary}>
          <ThemeContextProvider>
            <MotionProvider>
              <ActiveSectionContextProvider>
                <Header />
                {children}
                <Footer dictionary={dictionary} />

                <Toaster position={dir === "rtl" ? "top-left" : "top-right"} />
                <LanguageLink />
                <ThemeSwitch />
              </ActiveSectionContextProvider>
            </MotionProvider>
          </ThemeContextProvider>
        </DictionaryProvider>
      </body>
    </html>
  );
}
