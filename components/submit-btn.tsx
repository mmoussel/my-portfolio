import React from "react";
import clsx from "clsx";
import { useDictionary } from "@/context/dictionary-context";
import { FaPaperPlane } from "react-icons/fa";
import { experimental_useFormStatus as useFormStatus } from "react-dom";

export default function SubmitBtn() {
  const { pending } = useFormStatus();
  const { contact } = useDictionary();

  return (
    <button
      type="submit"
      className="control group relative flex h-14 w-full items-center justify-center sm:h-[3rem] sm:w-[10rem] bg-accent text-on-accent font-semibold rounded-full enabled:hover:bg-accent-strong motion-safe:enabled:active:scale-[0.97] motion-reduce:active:opacity-80 transition duration-[160ms] ease-out-quint disabled:opacity-70"
      disabled={pending}
    >
      <span
        className={clsx(
          "flex items-center gap-2 transition duration-200 ease-out-quint",
          pending ? "opacity-0 motion-safe:scale-95" : "opacity-100"
        )}
      >
        {contact.send}{" "}
        <FaPaperPlane className="text-xs opacity-70 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 rtl:-scale-x-100 rtl:motion-safe:group-hover:-translate-x-1" />
      </span>

      <span
        className={clsx(
          "absolute inset-0 flex items-center justify-center transition duration-200 ease-out-quint",
          pending ? "opacity-100" : "opacity-0 motion-safe:scale-95"
        )}
        aria-hidden="true"
      >
        <span
          className={clsx(
            "h-5 w-5 rounded-full border-b-2 border-on-accent",
            pending && "animate-spin"
          )}
        ></span>
      </span>
    </button>
  );
}
