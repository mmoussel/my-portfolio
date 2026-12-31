"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Experience() {
  const { ref } = useSectionInView("Experience");

  return (
    <section id="experience" ref={ref} className="scroll-mt-28">
      <SectionHeading>My experience</SectionHeading>
      <ol>
        {experiencesData.map((item) => (
          <li
            key={item.location}
            className="grid md:grid-cols-[12rem_1fr]"
          >
            <p className="mb-2 text-muted md:mb-0 md:pr-6">{item.date}</p>

            <div className="relative border-l-2 border-line pb-12 pl-6 md:pl-10">
              <span
                aria-hidden="true"
                className="absolute -left-[0.4375rem] top-2 h-3 w-3 rounded-full bg-accent"
              />
              <h3 className="text-2xl font-bold tracking-tight">
                {item.title}
              </h3>
              <a
                className="mt-1 inline-block font-medium text-accent underline-offset-4 hover:underline"
                href={item.companySite}
                target="_blank"
                rel="noreferrer"
              >
                {item.location}
              </a>
              <ul className="mt-4 max-w-[42rem] list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
                {item.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
