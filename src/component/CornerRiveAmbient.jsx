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
 * TopLeftRiveMachine
 * Subtle ice-tinted productive Rive state machine (`little_machine.riv`)
 * blended softly into the upper-left glacial mist.
 */
function TopLeftRiveMachine() {
  const { rive, RiveComponent } = useRive({
    src: "/rive/little_machine.riv",
    stateMachines: "State Machine 1",
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.TopLeft,
    }),
  });

  const trigger = useStateMachineInput(rive, "State Machine 1", "Trigger 1");

  useEffect(() => {
    if (!trigger) return;
    const interval = setInterval(() => {
      if (!document.hidden) {
        try {
          trigger.fire();
        } catch {}
      }
    }, 7500);
    return () => clearInterval(interval);
  }, [trigger]);

  return (
    <div
      aria-hidden="true"
      style={{
        WebkitMaskImage:
          "radial-gradient(circle at 28% 28%, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.28) 48%, transparent 74%)",
        maskImage:
          "radial-gradient(circle at 28% 28%, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.28) 48%, transparent 74%)",
        filter: "grayscale(0.35) hue-rotate(165deg) brightness(1.05)",
      }}
      className="hidden md:block fixed -top-8 -left-10 w-[320px] h-[320px] z-[1] opacity-[0.18] pointer-events-none select-none"
    >
      <RiveComponent className="w-full h-full" />
    </div>
  );
}

/**
 * BottomRightRiveCorner
 * Expressive stylized Rive character & star-burst ambient element (`skills.riv`)
 * softly feathered into the bottom-right glacial corner, reacting to scroll & hover.
 */
function BottomRightRiveCorner() {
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
      levelInput.value = ratio < 0.35 ? 2 : ratio < 0.7 ? 1 : 2;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [levelInput]);

  return (
    <div
      aria-hidden="true"
      style={{
        WebkitMaskImage:
          "radial-gradient(circle at 70% 70%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.42) 50%, transparent 76%)",
        maskImage:
          "radial-gradient(circle at 70% 70%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.42) 50%, transparent 76%)",
        filter: "saturate(0.72) hue-rotate(-16deg) contrast(1.06)",
      }}
      className="fixed -bottom-6 -right-6 w-[230px] h-[230px] sm:w-[300px] sm:h-[300px] z-[1] opacity-25 sm:opacity-35 hover:opacity-60 transition-opacity duration-500 pointer-events-auto"
    >
      <RiveComponent className="w-full h-full" />
    </div>
  );
}

export default function CornerRiveAmbient() {
  return (
    <>
      <TopLeftRiveMachine />
      <BottomRightRiveCorner />
    </>
  );
}
