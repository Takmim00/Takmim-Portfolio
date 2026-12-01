"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function SitePreloader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef(null);
  const textLayerRef = useRef(null);
  const waveLiftRef = useRef(null);
  const waveSlideRef = useRef(null);
  const colsRef = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const liftEl = waveLiftRef.current;
    const slideEl = waveSlideRef.current;
    const textLayerEl = textLayerRef.current;
    const columns = colsRef.current.filter(Boolean);
    if (!liftEl || !slideEl || !textLayerEl || columns.length === 0) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      // Park all 5 columns cleanly above viewport top (no Tailwind transform conflict!)
      gsap.set(columns, { yPercent: -100, opacity: 1 });
      gsap.set(liftEl, { y: 175 });

      // Continuous horizontal sloshing wave crest
      const waveLoop = gsap.fromTo(
        slideEl,
        { x: 0 },
        {
          x: -300,
          duration: 1.05,
          repeat: -1,
          ease: "none",
        }
      );

      const tl = gsap.timeline({
        onComplete: () => {
          waveLoop.kill();
          document.body.style.overflow = prevOverflow;
          setVisible(false);
        },
      });

      // Phase 1: Sloshing liquid wave rises bottom-to-top inside "TAKMIM"
      tl.to(liftEl, {
        y: -18,
        duration: 1.55,
        ease: "power2.inOut",
      })
        // Brief confident hold at 100% solid fill
        .to({}, { duration: 0.22 })
        // Phase 2: 5 vertical emerald columns drop down in left-to-right stagger
        .to(columns, {
          yPercent: 0,
          duration: 0.72,
          stagger: 0.085,
          ease: "power3.inOut",
        })
        // Hide the preloader backdrop ONLY after all 5 columns fully cover the screen
        .set(textLayerEl, { display: "none" })
        // Phase 3: Same 5 columns continue downward off-screen to reveal homepage cleanly
        .to(columns, {
          yPercent: 100,
          duration: 0.72,
          stagger: 0.085,
          ease: "power3.inOut",
        });
    }, overlayRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  const wavePath =
    "M 0 20 Q 75 0 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20 T 1350 20 T 1500 20 T 1650 20 T 1800 20 L 1800 260 L 0 260 Z";

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] overflow-hidden select-none pointer-events-auto"
    >
      {/* Phase 1 Backdrop + Liquid-Wave Typographic Centerpiece */}
      <div
        ref={textLayerRef}
        style={{
          background:
            "linear-gradient(180deg, #0D1B15 0%, #08100D 55%, #050A08 100%)",
        }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6"
      >
        <div className="absolute w-[420px] h-[220px] rounded-full bg-[#C8FF2E]/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1100px] flex flex-col items-center gap-4 sm:gap-5">
          <svg
            viewBox="0 0 1200 200"
            className="w-full max-w-[980px] h-auto overflow-visible"
            role="img"
            aria-label="TAKMIM"
          >
            <defs>
              <mask id="takmim-text-mask">
                <text
                  x="600"
                  y="152"
                  textAnchor="middle"
                  className="font-display font-extrabold"
                  style={{
                    fontSize: "162px",
                    letterSpacing: "-0.04em",
                    fill: "#FFFFFF",
                  }}
                >
                  TAKMIM
                </text>
              </mask>

              <linearGradient
                id="takmim-wave-grad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#E4FF8F" />
                <stop offset="35%" stopColor="#C8FF2E" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>

            <text
              x="600"
              y="152"
              textAnchor="middle"
              className="font-display font-extrabold"
              style={{
                fontSize: "162px",
                letterSpacing: "-0.04em",
                fill: "#C8FF2E",
                fillOpacity: 0.16,
              }}
            >
              TAKMIM
            </text>

            <g mask="url(#takmim-text-mask)">
              <g ref={waveLiftRef} transform="translate(0, 175)">
                <g ref={waveSlideRef}>
                  <path d={wavePath} fill="url(#takmim-wave-grad)" />
                </g>
              </g>
            </g>
          </svg>

          <p className="font-mono text-[11px] sm:text-sm font-semibold uppercase tracking-[0.32em] text-[#9AA8A0]">
            FULL-STACK · MOBILE · AI ARCHITECT
          </p>
        </div>
      </div>

      {/* Phase 2 & 3: 5-Column Staggered Downward Curtain Wipe */}
      <div className="absolute inset-0 z-30 flex pointer-events-none">
        {[0, 1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            ref={(el) => {
              colsRef.current[idx] = el;
            }}
            style={{
              background:
                "linear-gradient(180deg, #166547 0%, #0D3A2A 48%, #07140F 100%)",
              boxShadow: "0 20px 45px rgba(0, 0, 0, 0.65)",
            }}
            className="w-1/5 h-full opacity-0 border-r border-[#C8FF2E]/10 last:border-r-0 relative"
          >
            <div className="absolute bottom-0 inset-x-0 h-[3px] bg-[#C8FF2E]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
