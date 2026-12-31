"use server";

import React from "react";
import { Resend } from "resend";
import { validateString } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

// The resend.dev test sender only delivers to the Resend account's own address.
// Verify elmoussel.com in Resend and change `from` before pointing this elsewhere.
const FORM_RECIPIENT = "moussel2011@gmail.com";

export const sendEmail = async (formData: FormData) => {
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  // simple server-side validation
  if (!validateString(senderEmail, 500)) {
    return {
      error: "Invalid sender email",
    };
  }
  if (!validateString(message, 5000)) {
    return {
      error: "Invalid message",
    };
  }

  let data;
  try {
    // Created here because the constructor throws when the key is missing.
    const resend = new Resend(process.env.RESEND_API_KEY);
    data = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: FORM_RECIPIENT,
      // The sender is in the subject so Gmail doesn't merge everyone into one thread.
      subject: `Portfolio message from ${senderEmail.replace(/\s+/g, " ")}`,
      reply_to: senderEmail,
      react: React.createElement(ContactFormEmail, {
        message: message,
        senderEmail: senderEmail,
      }),
    });
  } catch (error: unknown) {
    console.error("Contact form email failed", error);
    return {
      error: "Your message wasn't sent. Please try again, or email me directly.",
    };
  }

  return {
    data,
  };
};
