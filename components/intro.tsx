"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare } from "react-icons/fa";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useDictionary } from "@/context/dictionary-context";
import { fadeInScale, springPop, fadeInUp, introContainer } from "@/lib/animations";
import avatar from "@/public/avatar.png";
import avatarOnDark from "@/public/avatar-on-dark.png";
import { profileLinks } from "@/lib/site";
import Typewriter from "./typewriter";

const pressable =
  "control motion-safe:active:scale-[0.97] motion-reduce:active:opacity-80 transition duration-[160ms] ease-out-quint";
const secondary = `${pressable} flex h-14 items-center justify-center rounded-full border border-line bg-surface hover:border-muted`;

export default function Intro() {
  const { ref } = useSectionInView("Home");
  const { intro } = useDictionary();
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <motion.section
      ref={ref}
      id="home"
      className="grid scroll-mt-[100rem] items-center gap-8 pt-24 sm:pt-28 lg:min-h-screen lg:grid-cols-2 lg:pt-20"
      variants={introContainer}
      initial="initial"
      animate="animate"
    >
      <div>
        <div className="relative w-fit">
          <motion.div variants={fadeInScale}>
            <Image
              src={avatar}
              alt={intro.portraitAlt}
              width="208"
              height="208"
              priority={true}
              className="-ms-1 h-[6.5rem] w-[6.5rem] dark:hidden"
            />
            <Image
              src={avatarOnDark}
              alt={intro.portraitAlt}
              width="208"
              height="208"
              priority={true}
              className="-ms-1 hidden h-[6.5rem] w-[6.5rem] dark:block"
            />
          </motion.div>

          <motion.span
            className="absolute -end-2 bottom-0 text-4xl"
            variants={springPop}
          >
            👋
          </motion.span>
        </div>

        <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-[3.25rem] sm:leading-[1.05] rtl:leading-[1.35] rtl:sm:leading-[1.3]">
          <Typewriter segments={intro.headline} speed={30} delay={0.3} />
        </h1>

        <motion.div
          className="mt-7 flex flex-wrap items-center gap-2 text-base font-semibold sm:mt-9 sm:gap-3 sm:text-lg"
          variants={fadeInUp}
        >
          <Link
            href="#contact"
            className={`${pressable} group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-on-accent sm:w-auto hover:bg-accent-strong`}
            onClick={() => {
              setActiveSection("Contact");
              setTimeOfLastClick(Date.now());
            }}
          >
            {intro.contact}{" "}
            <BsArrowRight className="transition motion-safe:group-hover:translate-x-1 rtl:-scale-x-100 rtl:motion-safe:group-hover:-translate-x-1" />
          </Link>

          <a
            className={`${secondary} group flex-1 gap-2 whitespace-nowrap px-2 sm:flex-none sm:px-7`}
            href="/Mustafa-Elmoussel.pdf"
            download
          >
            {intro.downloadCv}{" "}
            <HiDownload className="transition motion-safe:group-hover:translate-y-1" />
          </a>

          {/* Kept together, so neither wraps onto a line of its own. */}
          <div className="flex gap-2 sm:gap-3">
            <a
              className={`${secondary} w-14`}
              href={profileLinks.linkedin}
              target="_blank"
              rel="me noreferrer"
              aria-label="LinkedIn"
            >
              <BsLinkedin />
            </a>

            <a
              className={`${secondary} w-14 text-[1.35rem]`}
              href={profileLinks.github}
              target="_blank"
              rel="me noreferrer"
              aria-label="GitHub"
            >
              <FaGithubSquare />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Empty on purpose: marks where the 3D background puts the screens. */}
      <div
        data-stage
        aria-hidden="true"
        className="mt-4 aspect-[10/9] w-full sm:mt-16 lg:mt-0 lg:aspect-square xl:w-[115%]"
      />
    </motion.section>
  );
}
