"use client";

import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { motion } from "framer-motion";
import clsx from "clsx";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";
import { contactInfo } from "@/lib/data";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import CopyButton from "./copy-button";
import toast from "react-hot-toast";
import { fadeInScale } from "@/lib/animations";
import { HiCheck, HiMail, HiPhone } from "react-icons/hi";

const fieldClass =
  "mt-2 block w-full rounded-xl border border-muted/60 bg-surface p-4 font-normal transition-colors hover:border-muted";

const actionClass =
  "control flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 font-semibold transition duration-[160ms] ease-out-quint motion-safe:active:scale-[0.97] motion-reduce:active:opacity-80 sm:flex-none";

const valueClass =
  "mt-1 break-words text-xl font-semibold tracking-tight sm:text-2xl sm:tracking-tight";

export default function Contact() {
  const { ref } = useSectionInView("Contact", 0.5);
  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);
  const [sent, setSent] = useState(false);

  // The form is gone, so move focus to the message that replaced it.
  useEffect(() => {
    if (!sent) return;
    sentRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "nearest" });
  }, [sent]);

  const submit = async (formData: FormData) => {
    try {
      const { error } = await sendEmail(formData);

      if (error) {
        toast.error(error);
        return;
      }
    } catch {
      // The request never got an answer, for example when offline.
      toast.error("Your message wasn't sent. Check your connection and try again.");
      return;
    }

    // Clear any error left from an earlier try.
    toast.dismiss();
    formRef.current?.reset();
    setSent(true);
  };

  const sendAnother = () => {
    // The input can only take focus once the form is visible again.
    flushSync(() => setSent(false));
    emailRef.current?.focus();
  };

  return (
    <section id="contact" ref={ref} className="scroll-mt-20 sm:scroll-mt-28">
      <SectionHeading>Contact me</SectionHeading>

      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-lg leading-relaxed">
            Call me, email me, or send a message with the form.
          </p>

          <dl className="mt-8 space-y-8">
            <div>
              <dt className="text-muted">Phone</dt>
              <dd>
                <p className={valueClass}>{contactInfo.phoneDisplay}</p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className={`${actionClass} bg-accent text-on-accent hover:bg-accent-strong`}
                  >
                    <HiPhone aria-hidden="true" className="text-xl" />
                    Call me
                  </a>
                  <CopyButton
                    value={contactInfo.phone}
                    label="Copy phone number"
                  />
                </div>
              </dd>
            </div>

            <div>
              <dt className="text-muted">Email</dt>
              <dd>
                <p className={valueClass}>{contactInfo.email}</p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className={`${actionClass} border border-line bg-surface hover:border-muted`}
                  >
                    <HiMail aria-hidden="true" className="text-xl" />
                    Email me
                  </a>
                  <CopyButton
                    value={contactInfo.email}
                    label="Copy email address"
                  />
                </div>
              </dd>
            </div>
          </dl>
        </div>

        {/* The hidden form keeps its height, so the page doesn't jump. */}
        <div ref={panelRef} className="relative scroll-mt-20 sm:scroll-mt-28">
          <form
            ref={formRef}
            className={clsx("flex flex-col gap-5 font-semibold", sent && "invisible")}
            action={submit}
          >
            <label>
              Your email
              <input
                ref={emailRef}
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
                className={`${fieldClass} h-40 resize-y sm:h-52`}
                name="message"
                required
                maxLength={5000}
              />
            </label>
            <SubmitBtn />
          </form>

          {sent && (
            <motion.div
              variants={fadeInScale}
              initial="initial"
              animate="animate"
              className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-line bg-surface p-6 text-center"
            >
              <span
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-3xl text-on-accent"
              >
                <HiCheck />
              </span>
              <h3
                ref={sentRef}
                tabIndex={-1}
                className="mt-6 text-2xl font-bold tracking-tight focus-visible:ring-0 focus-visible:ring-offset-0"
              >
                Email sent successfully
              </h3>
              <p className="mt-2 max-w-[24rem] leading-relaxed text-muted">
                Thank you for your message. I&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={sendAnother}
                className={`${actionClass} mt-8 !flex-none border border-line bg-surface hover:border-muted`}
              >
                Send another email
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
