"use client";

import React, { useEffect, useState } from "react";
import SectionHeading from "./section-heading";
import SkillChip from "./skill-chip";
import { skillsData } from "@/lib/data";
import { useDictionary } from "@/context/dictionary-context";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { denseStaggerContainer } from "@/lib/animations";

export default function Skills() {
  const { ref } = useSectionInView("Skills");
  const { skills: text } = useDictionary();
  // Held here so only one pill is expanded at a time.
  const [openSkill, setOpenSkill] = useState<string | null>(null);

  useEffect(() => {
    if (!openSkill) return;
    const close = () => setOpenSkill(null);
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest("#skills li")) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openSkill]);

  return (
    <section id="skills" ref={ref} className="scroll-mt-20 sm:scroll-mt-28">
      <SectionHeading>{text.heading}</SectionHeading>
      <div className="flex flex-col gap-7 md:gap-6">
        {skillsData.map(({ group, skills }) => (
          <div key={group} className="grid gap-3 md:grid-cols-[12rem_1fr]">
            <h3 className="text-xl font-bold md:pt-1.5">{text.groups[group]}</h3>
            <motion.ul
              className="flex flex-wrap gap-2"
              variants={denseStaggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {skills.map((skill) => (
                <SkillChip
                  key={skill.name}
                  skill={skill}
                  open={openSkill === skill.name}
                  onOpen={() => setOpenSkill(skill.name)}
                  onClose={() =>
                    setOpenSkill((current) =>
                      current === skill.name ? null : current
                    )
                  }
                />
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </section>
  );
}
