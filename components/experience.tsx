"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { experiencesData } from "@/lib/data";
import { useDictionary } from "@/context/dictionary-context";
import { useSectionInView } from "@/lib/hooks";

export default function Experience() {
  const { ref } = useSectionInView("Experience");
  const { experience } = useDictionary();

  return (
    <section id="experience" ref={ref} className="scroll-mt-20 sm:scroll-mt-28">
      <SectionHeading>{experience.heading}</SectionHeading>
      <ol>
        {experiencesData.map(({ company, companySite }) => {
          const item = experience.items[company];

          return (
            <li
              key={company}
              className="grid md:grid-cols-[12rem_1fr]"
            >
              <p className="hidden pe-6 text-muted md:block">{item.date}</p>

              <div className="relative border-s-2 border-line pb-10 ps-5 md:pb-12 md:ps-10">
                <span
                  aria-hidden="true"
                  className="absolute -start-[0.4375rem] top-1.5 md:top-2 h-3 w-3 rounded-full bg-accent"
                />
                {/* On phones the date sits inside the line, so the line never breaks. */}
                <p className="mb-1 text-muted md:hidden">{item.date}</p>
                <h3 className="text-[1.375rem] leading-snug sm:text-2xl font-bold tracking-tight">
                  {item.title}
                </h3>
                <a
                  className="tap-area mt-1 inline-block font-medium text-accent underline-offset-4 hover:underline"
                  href={companySite}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.location}
                </a>
                <ul className="mt-4 max-w-[42rem] list-disc space-y-2 ps-5 leading-relaxed marker:text-muted">
                  {item.description.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
