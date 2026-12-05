"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function SitePreloader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef(null);
  const curtainRef = useRef(null);
  const textContentRef = useRef(null);
  const waveLiftRef = useRef(null);
  const waveSlideRef = useRef(null);
  const bottomWaveBackRef = useRef(null);
  const bottomWaveFrontRef = useRef(null);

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
    const curtainEl = curtainRef.current;
    const textContentEl = textContentRef.current;
    const bottomBackEl = bottomWaveBackRef.current;
    const bottomFrontEl = bottomWaveFrontRef.current;

    if (!liftEl || !slideEl || !curtainEl || !textContentEl) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";
    window.__lenis?.stop?.();

    const restoreScroll = () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.__lenis?.start?.();
    };

    const ctx = gsap.context(() => {
      gsap.set(liftEl, { y: 175 });

      // Continuous horizontal sloshing wave inside "TAKMIM"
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

      // Continuous rolling liquid wave along the bottom curtain skirt
      const skirtFrontLoop = bottomFrontEl
        ? gsap.fromTo(
            bottomFrontEl,
            { x: 0 },
            {
              x: -720,
              duration: 1.35,
              repeat: -1,
              ease: "none",
            }
          )
        : null;

      const skirtBackLoop = bottomBackEl
        ? gsap.fromTo(
            bottomBackEl,
            { x: -720 },
            {
              x: 0,
              duration: 1.85,
              repeat: -1,
              ease: "none",
            }
          )
        : null;

      const tl = gsap.timeline({
        onComplete: () => {
          waveLoop.kill();
          skirtFrontLoop?.kill();
          skirtBackLoop?.kill();
          restoreScroll();
          setVisible(false);
        },
      });

      // Phase 1: Sloshing liquid wave rises bottom-to-top inside "TAKMIM"
      tl.to(liftEl, {
        y: -18,
        duration: 1.5,
        ease: "power2.inOut",
      })
        // Brief confident hold at 100% solid fill
        .to({}, { duration: 0.2 })
        // Phase 2: Text gently lifts & fades out
        .to(textContentEl, {
          y: -36,
          opacity: 0,
          duration: 0.38,
          ease: "power2.in",
        })
        // Phase 3: Entire backdrop glides upward with rolling multi-crest liquid wave bottom
        .to(
          curtainEl,
          {
            y: () => -(window.innerHeight + 240),
            duration: 1.05,
            ease: "power3.inOut",
          },
          "<0.08"
        );
    }, overlayRef);

    return () => {
      restoreScroll();
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  // Sloshing wave path for TAKMIM text fill
  const wavePath =
    "M 0 20 Q 75 0 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20 T 1350 20 T 1500 20 T 1650 20 T 1800 20 L 1800 260 L 0 260 Z";

  // Seamless 720px-repeating rolling wave paths for bottom curtain skirt (width 2880px = 4 cycles)
  const frontSkirtWave =
    "M 0 0 L 2880 0 L 2880 90 Q 2700 155 2520 90 T 2160 90 T 1800 90 T 1440 90 T 1080 90 T 720 90 T 360 90 T 0 90 Z";
  const frontSkirtStroke =
    "M 0 90 Q 180 25 360 90 T 720 90 T 1080 90 T 1440 90 T 1800 90 T 2160 90 T 2520 90 T 2880 90";
  const backSkirtWave =
    "M 0 0 L 2880 0 L 2880 112 Q 2700 182 2520 112 T 2160 112 T 1800 112 T 1440 112 T 1080 112 T 720 112 T 360 112 T 0 112 Z";

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] overflow-hidden select-none pointer-events-auto"
    >
      {/* Rolling Liquid-Wave Curtain Backdrop */}
      <div
        ref={curtainRef}
        style={{
          background:
            "linear-gradient(180deg, #0D1B15 0%, #08100D 55%, #050A08 100%)",
        }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 will-change-transform"
      >
        <div className="absolute w-[420px] h-[220px] rounded-full bg-[#C8FF2E]/10 blur-[120px] pointer-events-none" />

        <div
          ref={textContentRef}
          className="relative z-10 w-full max-w-[1100px] flex flex-col items-center gap-4 sm:gap-5 will-change-transform"
        >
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
                  y="150"
                  textAnchor="middle"
                  style={{
                    fontFamily: "var(--font-preloader), sans-serif",
                    fontWeight: 900,
                    fontSize: "145px",
                    letterSpacing: "0.02em",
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
              y="150"
              textAnchor="middle"
              style={{
                fontFamily: "var(--font-preloader), sans-serif",
                fontWeight: 900,
                fontSize: "145px",
                letterSpacing: "0.02em",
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

        {/* Attached Bottom Rolling Liquid-Wave Skirt (Double-Layered Wave) */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="absolute top-[calc(100%-2px)] left-0 w-full h-[140px] sm:h-[190px] pointer-events-none overflow-hidden"
        >
          {/* Trailing Translucent Emerald/Lime Back Wave */}
          <g ref={bottomWaveBackRef}>
            <path d={backSkirtWave} fill="#143326" opacity="0.65" />
          </g>

          {/* Primary Obsidian Front Wave + Glowing Lime Crest Line */}
          <g ref={bottomWaveFrontRef}>
            <path d={frontSkirtWave} fill="#050A08" />
            <path
              d={frontSkirtStroke}
              fill="none"
              stroke="#C8FF2E"
              strokeWidth="3"
              strokeOpacity="0.72"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
