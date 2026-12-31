import React from "react";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-5xl page-gutter pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-muted sm:pr-20 lg:px-0">
      <small className="mb-2 block text-xs">
        &copy; 2026 Mustafa. All rights reserved.
      </small>
      <p className="text-xs">
        <span className="font-semibold">About this website:</span> built with
        React & Next.js (App Router & Server Actions), TypeScript, Tailwind CSS,
        Framer Motion, React Email & Resend, Vercel hosting.
      </p>
    </footer>
  );
}
