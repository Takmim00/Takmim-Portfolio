"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const LivingScrollBackground = dynamic(
  () => import("./LivingScrollBackground"),
  { ssr: false }
);

const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });

export default function BackgroundStageLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Preload JS chunks early (network only, zero WebGL work until mount)
    void import("./LivingScrollBackground");
    void import("./CustomCursor");

    let triggered = false;
    const startStage = () => {
      if (triggered) return;
      triggered = true;
      setReady(true);
    };

    // Wait until the TAKMIM Phase 1 liquid-wave fill finishes (preloader-bg-mount)
    // so WebGL initializes behind the opaque curtain with zero animation stutter
    // and is already painted before the curtain lifts.
    if (document.documentElement.classList.contains("preloader-active")) {
      window.addEventListener("preloader-bg-mount", startStage, { once: true });
      window.addEventListener("preloader-done", startStage, { once: true });
      const fallback = setTimeout(startStage, 2000);
      return () => {
        window.removeEventListener("preloader-bg-mount", startStage);
        window.removeEventListener("preloader-done", startStage);
        clearTimeout(fallback);
      };
    }

    startStage();
  }, []);

  if (!ready) return null;

  return (
    <>
      <LivingScrollBackground />
      <CustomCursor />
    </>
  );
}
