"use client";

import React from "react";
import SectionHeading from "./section-heading";
import Typewriter, { type TypeSegment } from "./typewriter";
import { useSectionInView } from "@/lib/hooks";

const strong = "font-semibold";

const heading = ["About me"];

const story: TypeSegment[] = [
  "After graduating with a degree in ",
  { text: "Accounting and Business Management", className: strong },
  ", I decided to pursue my passion for programming. I enrolled in a coding bootcamp and learned ",
  { text: "full-stack web development", className: strong },
  ". My favorite part of programming is the problem-solving aspect. I love the feeling of finally figuring out a solution to a problem. My core stack is ",
  { text: "TypeScript, Next.js, React Native and Node.js", className: strong },
  ". I have 6+ years of experience building fintech and e-commerce products across web, mobile and backend, and I'm currently building an ",
  { text: "AI-driven debt collection platform", className: strong },
  ". I am always looking to learn new technologies.",
  "\n\nWhen I'm not coding, I enjoy playing video games 🎮, watching movies 📺, watching football matches ⚽, and playing it also 💪. I also enjoy ",
  { text: "reading new books 📚", className: strong },
  ".",
];

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <section ref={ref} id="about" className="scroll-mt-20 sm:scroll-mt-28">
      <SectionHeading>
        <Typewriter segments={heading} speed={24} />
      </SectionHeading>
      <p className="max-w-[42rem] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
        <Typewriter segments={story} speed={150} delay={0.4} />
      </p>
    </section>
  );
}
