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
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), {
        timeout: 250,
      });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setReady(true), 60);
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
