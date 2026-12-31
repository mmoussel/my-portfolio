"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { skillsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { denseStaggerContainer, staggerItem } from "@/lib/animations";

export default function Skills() {
  const { ref } = useSectionInView("Skills");

  return (
    <section id="skills" ref={ref} className="scroll-mt-28">
      <SectionHeading>My skills</SectionHeading>
      <div className="flex flex-col gap-8 md:gap-6">
        {skillsData.map(({ group, skills }) => (
          <div key={group} className="grid gap-3 md:grid-cols-[12rem_1fr]">
            <h3 className="text-xl font-bold md:pt-1.5">{group}</h3>
            <motion.ul
              className="flex flex-wrap gap-2"
              variants={denseStaggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {skills.map((skill) => (
                <motion.li
                  className="rounded-md border border-line bg-surface px-3.5 py-2"
                  key={skill}
                  variants={staggerItem}
                >
                  {skill}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </section>
  );
}
