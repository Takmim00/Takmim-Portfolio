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
    // Defer WebGL & cursor mount until after initial paint & hydration settle
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), {
        timeout: 900,
      });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setReady(true), 350);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <>
      <LivingScrollBackground />
      <CustomCursor />
    </>
  );
}
