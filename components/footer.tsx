import React from "react";
import type { Dictionary } from "@/lib/i18n/types";

export default function Footer({ dictionary }: { dictionary: Dictionary }) {
  const { footer } = dictionary;

  return (
    <footer className="mx-auto w-full max-w-5xl page-gutter pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-muted sm:pe-20 lg:px-0">
      <small className="mb-2 block text-xs">{footer.rights}</small>
      <p className="mb-2 text-xs">{footer.nameNote}</p>
      <p className="text-xs">
        <span className="font-semibold">{footer.aboutLabel}</span>{" "}
        {footer.about}
      </p>
    </footer>
  );
}
