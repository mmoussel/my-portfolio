"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import { useDictionary } from "@/context/dictionary-context";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects");
  const { projects } = useDictionary();

  return (
    <section ref={ref} id="projects" className="scroll-mt-20 sm:scroll-mt-28">
      <SectionHeading>{projects.heading}</SectionHeading>
      <div className="flex flex-col gap-14 sm:gap-24">
        {projectsData.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
