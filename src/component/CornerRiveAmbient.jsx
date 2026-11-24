"use client";

import { useEffect } from "react";
import {
  useRive,
  useStateMachineInput,
  Layout,
  Fit,
  Alignment,
  RuntimeLoader,
} from "@rive-app/react-canvas";

if (typeof window !== "undefined") {
  RuntimeLoader.setWasmUrl("/rive/rive.wasm");
}

/**
 * CornerRiveAmbient
 * Subtle ambient Rive motion anchored cleanly in the background corner,
 * softly feathered into the Ice-Obsidian theme and synced automatically with scroll depth.
 */
export default function CornerRiveAmbient() {
  const { rive, RiveComponent } = useRive({
    src: "/rive/skills.riv",
    stateMachines: "State Machine 1",
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.BottomRight,
    }),
  });

  const levelInput = useStateMachineInput(rive, "State Machine 1", "Level", 2);

  useEffect(() => {
    if (!levelInput) return;
    levelInput.value = 2;

    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (ratio < 0.33) {
        levelInput.value = 2;
      } else if (ratio < 0.68) {
        levelInput.value = 1;
      } else {
        levelInput.value = 2;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [levelInput]);

  return (
    <div
      aria-hidden="true"
      style={{
        WebkitMaskImage:
          "radial-gradient(circle at 68% 68%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 48%, transparent 76%)",
        maskImage:
          "radial-gradient(circle at 68% 68%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 48%, transparent 76%)",
        filter: "saturate(0.75) hue-rotate(-18deg) contrast(1.05)",
      }}
      className="fixed -bottom-6 -right-6 w-[250px] h-[250px] sm:w-[330px] sm:h-[330px] z-[1] opacity-30 sm:opacity-40 hover:opacity-65 transition-opacity duration-500 pointer-events-auto"
    >
      <RiveComponent className="w-full h-full" />
    </div>
  );
}
