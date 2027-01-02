"use client";

import React, { createContext, useContext } from "react";
import type { Dictionary } from "@/lib/i18n/types";

const DictionaryContext = createContext<Dictionary | null>(null);

type DictionaryProviderProps = {
  dictionary: Dictionary;
  children: React.ReactNode;
};

// The layout passes in one language, so the other is never downloaded.
export default function DictionaryProvider({
  dictionary,
  children,
}: DictionaryProviderProps) {
  return (
    <DictionaryContext.Provider value={dictionary}>
      {children}
    </DictionaryContext.Provider>
  );
}

export function useDictionary() {
  const context = useContext(DictionaryContext);

  if (context === null) {
    throw new Error("useDictionary must be used within a DictionaryProvider");
  }

  return context;
}
