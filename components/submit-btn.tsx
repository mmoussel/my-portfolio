import React from "react";
import clsx from "clsx";
import { FaPaperPlane } from "react-icons/fa";
import { experimental_useFormStatus as useFormStatus } from "react-dom";

export default function SubmitBtn() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="group relative flex items-center justify-center h-[3rem] w-[8rem] bg-gray-900 text-white rounded-full outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-gray-900 motion-safe:enabled:hover:scale-110 hover:bg-gray-950 motion-safe:enabled:active:scale-[0.97] motion-reduce:active:opacity-80 transition duration-[160ms] ease-out-quint dark:bg-white dark:bg-opacity-10 disabled:bg-opacity-65"
      disabled={pending}
    >
      <span
        className={clsx(
          "flex items-center gap-2 transition duration-200 ease-out-quint",
          pending ? "opacity-0 motion-safe:scale-95" : "opacity-100"
        )}
      >
        Submit{" "}
        <FaPaperPlane className="text-xs opacity-70 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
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
            "h-5 w-5 rounded-full border-b-2 border-white",
            pending && "animate-spin"
          )}
        ></span>
      </span>
    </button>
  );
}
