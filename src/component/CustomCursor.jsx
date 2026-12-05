"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState("");
  const [cursorSize, setCursorSize] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || !isDesktop || prefersReduced) return;

    document.documentElement.classList.add("hide-native-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let rafId;
    let scrollRafId = null;
    let isVisible = false;
    let prevActive = false;
    let prevLabel = "";
    let prevSize = "";

    const syncTarget = (el) => {
      const target = el?.closest?.(
        "[data-cursor], a, button, input, textarea"
      );
      const nextActive = Boolean(target);
      const nextLabel = target ? target.getAttribute("data-cursor") || "" : "";
      const nextSize = target ? target.getAttribute("data-cursor-size") || "" : "";

      if (nextActive !== prevActive) {
        prevActive = nextActive;
        setActive(nextActive);
      }
      if (nextLabel !== prevLabel) {
        prevLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextSize !== prevSize) {
        prevSize = nextSize;
        setCursorSize(nextSize);
      }
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
    };

    const onOver = (e) => {
      syncTarget(e.target);
    };

    const onScroll = () => {
      if (!isVisible || scrollRafId !== null) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        const el = document.elementFromPoint(pos.x, pos.y);
        syncTarget(el);
      });
    };

    const onLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (document.hidden || !isVisible) return;
      const dx = pos.x - ring.x;
      const dy = pos.y - ring.y;
      if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) return;
      ring.x += dx * 0.14;
      ring.y += dy * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    loop();

    return () => {
      document.documentElement.classList.remove("hide-native-cursor");
      cancelAnimationFrame(rafId);
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none hidden lg:block"
    >
      {/* Crisp center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-gold transition-opacity duration-200 ${
          label ? "opacity-0" : "opacity-95"
        }`}
      />
      {/* Smooth lagged magnetic ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
          label
            ? cursorSize === "sm"
              ? "-ml-[26px] -mt-[26px] w-[52px] h-[52px] bg-lime text-[#08100D] border-lime shadow-gold"
              : "-ml-10 -mt-10 w-20 h-20 bg-lime text-[#08100D] border-lime shadow-gold"
            : active
              ? "-ml-5 -mt-5 w-10 h-10 border-gold bg-gold-soft scale-110"
              : "-ml-4 -mt-4 w-8 h-8 border-gold/45"
        }`}
      >
        {label && (
          <span
            className={`font-mono font-bold uppercase ${
              cursorSize === "sm"
                ? "text-[8px] tracking-[0.14em]"
                : "text-[9px] tracking-[0.18em]"
            }`}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
