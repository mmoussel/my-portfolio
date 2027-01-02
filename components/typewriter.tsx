"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useDictionary } from "@/context/dictionary-context";

export type TypeSegment = string | { text: string; className?: string };

type TypewriterProps = {
  segments: readonly TypeSegment[];
  /** Characters per second. */
  speed?: number;
  /** Seconds to wait once the text is in view. */
  delay?: number;
};

// Types its text out the first time it scrolls into view. The full text is laid
// out from the start, with the untyped part transparent, so nothing around it
// moves and screen readers get all of it. "\n" in a segment is a line break.
// Arabic letters change shape when split from their neighbours, so right-to-left
// text appears a word at a time.
export default function Typewriter({
  segments,
  speed = 30,
  delay = 0,
}: TypewriterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { dir } = useDictionary();
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [count, setCount] = useState(0);

  const parts = useMemo(() => {
    let start = 0;
    return segments.map((segment) => {
      const { text, className } =
        typeof segment === "string"
          ? { text: segment, className: undefined }
          : segment;
      // Array.from keeps emoji in one piece.
      const chars = Array.from(text);
      const part = { chars, className, start };
      start += chars.length;
      return part;
    });
  }, [segments]);
  const last = parts[parts.length - 1];
  const total = last.start + last.chars.length;

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(total);
      return;
    }

    let frame = 0;
    const startedAt = performance.now() + delay * 1000;
    const step = (now: number) => {
      const typed = Math.floor(((now - startedAt) / 1000) * speed);
      setCount(Math.min(total, Math.max(0, typed)));
      if (typed < total) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, total, speed, delay]);

  const typing = count > 0 && count < total;

  return (
    <span ref={ref} className="whitespace-pre-line">
      {parts.map(({ chars, className, start }, i) => {
        let typed = Math.min(chars.length, Math.max(0, count - start));
        if (dir === "rtl") {
          while (typed > 0 && typed < chars.length && !/\s/.test(chars[typed - 1])) {
            typed--;
          }
        }
        const hasCaret =
          typing && count > start && count <= start + chars.length;

        return (
          <span key={i} className={className}>
            {chars.slice(0, typed).join("")}
            {hasCaret && <span className="type-caret" aria-hidden="true" />}
            {typed < chars.length && (
              <span className="opacity-0">
                {chars.slice(typed).join("")}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
