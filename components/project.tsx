"use client";

import { useDictionary } from "@/context/dictionary-context";
import { projectsData } from "@/lib/data";
import { fadeInUp } from "@/lib/animations";
import Image from "next/image";
import { motion } from "framer-motion";

type ProjectProps = (typeof projectsData)[number];

export default function Project({
  title,
  tags,
  imageUrl,
}: ProjectProps) {
  const { companies, projects } = useDictionary();
  const name = companies[title];
  const { type, description } = projects.items[title];

  return (
    <motion.article
      className="group grid items-center gap-5 md:grid-cols-12 md:gap-12"
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="overflow-hidden rounded-lg border border-line md:col-span-7 md:group-even:order-last">
        <Image
          src={imageUrl}
          alt={projects.screenshotAlt.replace("{title}", name)}
          quality={90}
          sizes="(min-width: 1024px) 580px, (min-width: 768px) 58vw, 100vw"
          className="h-auto w-full transition-transform duration-500 ease-out-quint motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      <div className="md:col-span-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{name}</h3>
          <span className="rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium text-muted">
            {type}
          </span>
        </div>
        <p className="mt-2 text-lg sm:mt-3 leading-relaxed">{description}</p>
        <p className="mt-3 leading-relaxed text-muted">{tags.join(", ")}</p>
      </div>
    </motion.article>
  );
}
