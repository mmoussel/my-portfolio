import { useActiveSectionContext } from "@/context/active-section-context";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import type { SectionName } from "./types";

// By default a section is active while it crosses the middle of the viewport,
// which works for sections taller than the screen. The first and last sections
// may never reach the middle, so they pass a visible-ratio threshold instead.
export function useSectionInView(sectionName: SectionName, threshold?: number) {
  const { ref, inView } = useInView(
    threshold === undefined
      ? { rootMargin: "-50% 0px -50% 0px" }
      : { threshold }
  );
  const { setActiveSection, timeOfLastClick } = useActiveSectionContext();

  useEffect(() => {
    if (inView && Date.now() - timeOfLastClick > 1000) {
      setActiveSection(sectionName);
    }
  }, [inView, setActiveSection, timeOfLastClick, sectionName]);

  return {
    ref,
  };
}
