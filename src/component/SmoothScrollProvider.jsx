"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    window.__lenis = lenis;

    lenis.on("scroll", (e) => {
      ScrollTrigger.update();
      window.__scrollVelocity = e.velocity || 0;
      window.__scrollProgress = e.progress || 0;
    });

    const raf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once preloader/fonts settle (never mid-preloader!)
    const triggerRefresh = () => ScrollTrigger.refresh();
    let refreshTimer;
    if (document.documentElement.classList.contains("preloader-active")) {
      window.addEventListener("preloader-done", triggerRefresh, { once: true });
      refreshTimer = setTimeout(triggerRefresh, 3400);
    } else {
      refreshTimer = setTimeout(triggerRefresh, 350);
    }

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener("preloader-done", triggerRefresh);
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete window.__lenis;
      delete window.__scrollVelocity;
      delete window.__scrollProgress;
    };
  }, []);

  return children;
}
