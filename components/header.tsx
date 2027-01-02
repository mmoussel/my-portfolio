"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useDictionary } from "@/context/dictionary-context";
import {
  baseTransition,
  staggerContainer,
  staggerItemDown,
} from "@/lib/animations";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const { nav } = useDictionary();
  const listRef = useRef<HTMLUListElement>(null);

  // On phones the links scroll sideways, so keep the active one in view.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector("[aria-current]")?.closest("li");
    if (!list || !item) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
      behavior: reduced.matches ? "auto" : "smooth",
    });
  }, [activeSection]);

  return (
    <header className="z-[999] relative">
      <motion.div
        className="fixed top-0 left-1/2 h-[calc(3.5rem+env(safe-area-inset-top))] w-full rounded-none border-b border-line bg-surface/95 backdrop-blur-md sm:border sm:top-6 sm:h-[3.25rem] sm:w-[36rem] sm:rounded-full"
        initial={{ y: -20, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={baseTransition}
      ></motion.div>

      {/* layoutRoot and layoutScroll keep the active pill in place while the page
          or the row scrolls. */}
      <motion.nav
        layoutRoot
        aria-label={nav.label}
        className="fixed start-0 end-[6.5rem] top-[env(safe-area-inset-top)] flex h-14 sm:left-1/2 sm:right-auto sm:top-[1.7rem] sm:h-[initial] sm:-translate-x-1/2"
      >
        <motion.ul
          ref={listRef}
          layoutScroll
          className="nav-strip relative flex w-full items-center ps-2 pe-8 text-[0.9rem] font-medium text-muted sm:w-[initial] sm:gap-5 sm:px-0"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {links.map((link) => (
            <motion.li
              className="flex shrink-0 items-center justify-center relative"
              key={link.hash}
              variants={staggerItemDown}
            >
              <Link
                className={clsx(
                  "control flex h-12 w-full items-center justify-center px-3 hover:text-ink active:text-ink sm:h-auto sm:py-3 transition-colors rounded-full",
                  {
                    "text-ink":
                      activeSection === link.name,
                  }
                )}
                href={link.hash}
                aria-current={activeSection === link.name ? "true" : undefined}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
              >
                {nav.sections[link.name]}

                {link.name === activeSection && (
                  <motion.span
                    className="bg-accent/[0.12] rounded-full absolute inset-x-0 inset-y-1.5 -z-10 sm:inset-y-0"
                    layoutId="activeSection"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  ></motion.span>
                )}
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </motion.nav>
    </header>
  );
}
