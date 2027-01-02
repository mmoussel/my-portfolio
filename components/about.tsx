"use client";

import React from "react";
import SectionHeading from "./section-heading";
import Typewriter from "./typewriter";
import { useDictionary } from "@/context/dictionary-context";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");
  const { about } = useDictionary();

  return (
    <section ref={ref} id="about" className="scroll-mt-20 sm:scroll-mt-28">
      <SectionHeading>
        <Typewriter segments={[about.heading]} speed={24} />
      </SectionHeading>
      <p className="max-w-[42rem] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
        <Typewriter segments={about.story} speed={150} delay={0.4} />
      </p>
    </section>
  );
}
