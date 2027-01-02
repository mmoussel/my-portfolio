"use client";

import React from "react";
import { useDictionary } from "@/context/dictionary-context";

// A plain link: each language is its own document, and crawlers can follow it.
export default function LanguageLink() {
  const { otherLanguage } = useDictionary();

  return (
    <a
      className="control fixed end-14 top-[calc(0.25rem+env(safe-area-inset-top))] z-[1000] flex h-12 w-12 items-center justify-center rounded-full text-base font-semibold transition duration-[160ms] ease-out-quint motion-safe:hover:scale-[1.15] motion-safe:active:scale-[0.97] motion-reduce:active:opacity-80 sm:bottom-20 sm:end-5 sm:top-auto sm:z-50 sm:border sm:border-line sm:bg-surface sm:shadow-lg sm:shadow-ink/10"
      href={otherLanguage.path}
      hrefLang={otherLanguage.locale}
      lang={otherLanguage.locale}
      aria-label={otherLanguage.label}
      title={otherLanguage.label}
    >
      <span aria-hidden="true">{otherLanguage.short}</span>
    </a>
  );
}
