"use client";

import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Skill } from "@/lib/data";
import { staggerItem } from "@/lib/animations";

const chip =
  "rounded-md border border-line bg-surface px-3 py-1.5 text-[0.9375rem] sm:px-3.5 sm:py-2 sm:text-base";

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
  const tooltipId = useId();

  if (!skill.usedAt?.length) {
    return (
      <motion.li className={chip} variants={staggerItem}>
        {skill.name}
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
        type="button"
        className={`${chip} cursor-default text-left transition-colors duration-150 hover:border-accent ${
          open ? "border-accent" : ""
        }`}
        aria-describedby={open ? tooltipId : undefined}
        // Safari doesn't focus a tapped button, so taps open it through click.
        onClick={onOpen}
        onFocus={onOpen}
        onBlur={onClose}
      >
        {skill.name}
      </button>
      {open && <Tooltip id={tooltipId}>{skill.usedAt.join(" · ")}</Tooltip>}
    </motion.li>
  );
}

function Tooltip({ id, children }: { id: string; children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState(0);

  // Centred on the chip, then nudged sideways if it would leave the screen.
  useLayoutEffect(() => {
    if (!ref.current) return;
    const { left, right } = ref.current.getBoundingClientRect();
    const maxRight = document.documentElement.clientWidth - VIEWPORT_GUTTER;
    if (left < VIEWPORT_GUTTER) setShift(VIEWPORT_GUTTER - left);
    else if (right > maxRight) setShift(maxRight - right);
  }, []);

  return (
    // The bottom padding bridges the gap, so the pointer can reach the tooltip.
    <span
      ref={ref}
      id={id}
      role="tooltip"
      className="absolute bottom-full left-1/2 z-10 w-max max-w-[calc(100vw-1.5rem)] pb-2"
      style={{ transform: `translateX(calc(-50% + ${shift}px))` }}
    >
      <motion.span
        className="block rounded-md bg-ink px-3 py-1.5 text-sm font-medium text-ground shadow-lg"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
