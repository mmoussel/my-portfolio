"use client";

import React, { useEffect, useRef } from "react";
import { projectsData } from "@/lib/data";

const screens = projectsData.map(({ imageUrl }) => ({
  src: `/_next/image?url=${encodeURIComponent(imageUrl.src)}&w=828&q=80`,
  width: imageUrl.width,
  height: imageUrl.height,
}));

export default function Background3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let dispose: (() => void) | undefined;

    // Three.js loads after the page is usable. The scene is decoration, so a
    // failed download or missing WebGL leaves a plain background.
    import("@/lib/background-scene")
      .then(({ createBackgroundScene }) => {
        if (cancelled) return;
        dispose = createBackgroundScene({
          canvas,
          screens,
          reducedMotion: query.matches,
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10 h-screen w-full opacity-0 transition-opacity duration-500"
    />
  );
}
