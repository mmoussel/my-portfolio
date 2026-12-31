import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="mb-8 text-4xl font-extrabold tracking-tight sm:mb-12 sm:text-5xl">
      {children}
    </h2>
  );
}
