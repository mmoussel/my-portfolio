"use client";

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

  return (
    <button
      className="fixed bottom-5 right-5 z-50 bg-surface w-[3rem] h-[3rem] border border-line shadow-lg shadow-ink/10 rounded-full flex items-center justify-center motion-safe:hover:scale-[1.15] motion-safe:active:scale-[0.97] motion-reduce:active:opacity-80 transition duration-[160ms] ease-out-quint"
      type="button"
      aria-label="Dark theme"
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
    >
      <BsSun className={iconClass(theme === "light")} />
      <BsMoon className={iconClass(theme === "dark")} />
    </button>
  );
}
