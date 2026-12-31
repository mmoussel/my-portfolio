"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

const fieldClass =
  "mt-2 w-full rounded-md border border-muted/60 bg-surface p-4 font-normal transition-colors hover:border-muted";

export default function Contact() {
  const { ref } = useSectionInView("Contact", 0.75);

  return (
    <section id="contact" ref={ref} className="max-w-[42rem] scroll-mt-20 sm:scroll-mt-28">
      <SectionHeading>Contact me</SectionHeading>

      <p className="text-lg sm:-mt-6">
        Please contact me directly at{" "}
        <a
          className="tap-area font-medium text-accent underline underline-offset-4"
          href="mailto:moussel2011@gmail.com"
        >
          moussel2011@gmail.com
        </a>{" "}
        or through this form.
      </p>

      <form
        className="mt-8 flex sm:mt-10 flex-col gap-5 font-semibold"
        action={async (formData) => {
          const { error } = await sendEmail(formData);

          if (error) {
            toast.error(error);
            return;
          }

          toast.success("Message sent");
        }}
      >
        <label>
          Your email
          <input
            className={fieldClass}
            name="senderEmail"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            enterKeyHint="next"
            required
            maxLength={500}
          />
        </label>
        <label>
          Your message
          <textarea
            className={`${fieldClass} block h-40 sm:h-52`}
            name="message"
            required
            maxLength={5000}
          />
        </label>
        <SubmitBtn />
      </form>
    </section>
  );
}
