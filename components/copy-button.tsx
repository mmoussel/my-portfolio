"use client";

import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useDictionary } from "@/context/dictionary-context";
import toast from "react-hot-toast";
import { HiCheck, HiOutlineClipboard } from "react-icons/hi";

type CopyButtonProps = {
  value: string;
  label: string;
};

const iconClass = (visible: boolean) =>
  clsx(
    "absolute text-xl transition duration-200 ease-out-quint",
    visible ? "opacity-100" : "opacity-0 motion-safe:scale-75"
  );

export default function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const { contact } = useDictionary();
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      toast.error(`${contact.copyFailed} ${value}`);
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="control relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition duration-[160ms] ease-out-quint hover:border-muted hover:text-ink motion-safe:active:scale-[0.97] motion-reduce:active:opacity-80"
      >
        <HiOutlineClipboard className={iconClass(!copied)} />
        <HiCheck className={clsx(iconClass(copied), "text-accent")} />
      </button>
      <span role="status" className="sr-only">
        {copied ? contact.copied : ""}
      </span>
    </>
  );
}
