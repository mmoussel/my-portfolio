"use client";

import { useDictionary } from "@/context/dictionary-context";
import { useTheme } from "@/context/theme-context";
import React from "react";
import clsx from "clsx";
import { BsMoon, BsSun } from "react-icons/bs";

const iconClass = (visible: boolean) =>
  clsx(
    "absolute transition duration-200 ease-out-quint",
    visible ? "opacity-100" : "opacity-0 motion-safe:scale-95"
  );

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const { darkTheme } = useDictionary();

  return (
    <button
      className="control fixed end-2 top-[calc(0.25rem+env(safe-area-inset-top))] z-[1000] h-12 w-12 rounded-full sm:bottom-5 sm:end-5 sm:top-auto sm:z-50 sm:border sm:border-line sm:bg-surface sm:shadow-lg sm:shadow-ink/10 flex items-center justify-center motion-safe:hover:scale-[1.15] motion-safe:active:scale-[0.97] motion-reduce:active:opacity-80 transition duration-[160ms] ease-out-quint"
      type="button"
      aria-label={darkTheme}
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
    >
      <BsSun className={iconClass(theme === "light")} />
      <BsMoon className={iconClass(theme === "dark")} />
    </button>
  );
}
