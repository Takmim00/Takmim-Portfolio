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
    const startStage = () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => setReady(true), { timeout: 300 });
      } else {
        setTimeout(() => setReady(true), 60);
      }
    };

    // Wait until the preloader finishes so Three.js / WebGL shader compilation
    // never freezes the main thread during the TAKMIM liquid-wave animation.
    if (document.documentElement.classList.contains("preloader-active")) {
      const onPreloaderDone = () => startStage();
      window.addEventListener("preloader-done", onPreloaderDone, { once: true });
      const fallback = setTimeout(startStage, 3500);
      return () => {
        window.removeEventListener("preloader-done", onPreloaderDone);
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
