"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const AmbientIce3DBackground = dynamic(
  () => import("./AmbientIce3DBackground"),
  { ssr: false }
);
const CornerRiveAmbient = dynamic(() => import("./CornerRiveAmbient"), {
  ssr: false,
});

export default function BackgroundStageLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), {
        timeout: 600,
      });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <>
      <AmbientIce3DBackground />
      <CornerRiveAmbient />
    </>
  );
}
