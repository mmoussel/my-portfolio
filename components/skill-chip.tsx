"use client";

import React, { RefObject, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Company, Skill, SkillSource } from "@/lib/data";
import { useDictionary } from "@/context/dictionary-context";
import { staggerItem } from "@/lib/animations";

const surface = "rounded-md border bg-surface";
const padding = "px-3 py-1.5 sm:px-3.5 sm:py-2";
// Skill names are English on both pages, so they always read left to right.
const label = "text-[0.9375rem] sm:text-base";

const VIEWPORT_GUTTER = 12;

type SkillChipProps = {
  skill: Skill;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export default function SkillChip({
  skill,
  open,
  onOpen,
  onClose,
}: SkillChipProps) {
  const companiesId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  if (!skill.usedAt?.length) {
    return (
      <motion.li
        className={`${surface} ${padding} ${label} border-line`}
        variants={staggerItem}
      >
        <bdi>{skill.name}</bdi>
      </motion.li>
    );
  }

  return (
    <motion.li
      className="relative"
      variants={staggerItem}
      onPointerEnter={(e) => e.pointerType === "mouse" && onOpen()}
      onPointerLeave={(e) => e.pointerType === "mouse" && onClose()}
    >
      <button
        ref={buttonRef}
        type="button"
        className={`${surface} ${padding} ${label} block cursor-default border-line text-start`}
        aria-describedby={open ? companiesId : undefined}
        // Safari doesn't focus a tapped button, so taps open it through click.
        onClick={onOpen}
        onFocus={onOpen}
        onBlur={onClose}
      >
        <bdi>{skill.name}</bdi>
      </button>
      <AnimatePresence>
        {open && (
          <ExpandedChip
            key="expanded"
            id={companiesId}
            name={skill.name}
            usedAt={skill.usedAt}
            chipRef={buttonRef}
          />
        )}
      </AnimatePresence>
    </motion.li>
  );
}

type ExpandedChipProps = {
  id: string;
  name: string;
  usedAt: readonly SkillSource[];
  chipRef: RefObject<HTMLElement>;
};

// Starts exactly on top of the chip and grows over its neighbours, so the list
// never reflows. It ignores the pointer, which keeps covered chips hoverable.
function ExpandedChip({ id, name, usedAt, chipRef }: ExpandedChipProps) {
  const contentRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const { companies, dir, skills: text } = useDictionary();
  const sourceLabel = (source: SkillSource) => {
    if (source === "Courses") return text.courses;
    if (source === "This website") return text.thisWebsite;
    // Keeps a note after the company, e.g. "Barakah (NativeWind)".
    const [company] = source.split(" (");
    return source.replace(company, companies[company as Company]);
  };
  const [chip] = useState(() => {
    const rect = chipRef.current?.getBoundingClientRect();
    return { width: rect?.width ?? 0, height: rect?.height ?? 0, x: 0 };
  });
  const [size, setSize] = useState(chip);

  useLayoutEffect(() => {
    if (!contentRef.current || !chipRef.current) return;
    const content = contentRef.current.getBoundingClientRect();
    const { left, right } = chipRef.current.getBoundingClientRect();
    // The content box sits inside a 1px border on each side.
    const width = content.width + 2;
    const maxRight = document.documentElement.clientWidth - VIEWPORT_GUTTER;
    setSize({
      width,
      height: content.height + 2,
      // It grows away from the chip's starting edge, so only the far side can
      // leave the screen.
      x:
        dir === "rtl"
          ? Math.max(0, VIEWPORT_GUTTER - (right - width))
          : Math.min(0, maxRight - (left + width)),
    });
  }, [chipRef, dir]);

  return (
    <motion.span
      className={`${surface} pointer-events-none absolute start-0 top-0 overflow-hidden border-accent shadow-lg`}
      initial={{ ...chip, zIndex: 20 }}
      animate={{ ...size, zIndex: 20 }}
      exit={{ ...chip, zIndex: 10 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", duration: 0.4, bounce: 0, zIndex: { duration: 0 } }
      }
    >
      <span
        ref={contentRef}
        className={`${padding} block w-max max-w-[calc(100vw-1.5rem-2px)]`}
        style={{ minWidth: chip.width - 2 }}
      >
        {/* Same width as the chip, so the name wraps and sits identically. */}
        <span
          aria-hidden="true"
          className={`${label} -mx-3 block px-3 sm:-mx-3.5 sm:px-3.5`}
          style={{ width: chip.width - 2 }}
        >
          <bdi>{name}</bdi>
        </span>
        <span
          id={id}
          className="block pt-0.5 text-sm font-medium text-accent"
        >
          {usedAt.map((source, i) => (
            <motion.span
              key={source}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
                delay: reduceMotion ? 0 : 0.08 + i * 0.03,
              }}
            >
              {i > 0 && " · "}
              <bdi>{sourceLabel(source)}</bdi>
            </motion.span>
          ))}
        </span>
      </span>
    </motion.span>
  );
}
