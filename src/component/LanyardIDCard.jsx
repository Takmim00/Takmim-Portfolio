"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RotateCw, Sparkles, ShieldCheck, Move } from "lucide-react";

/**
 * Interactive Hanging ID Card with Lanyard ("Pita")
 * - Real-time spring-pendulum physics (drag, pull, swing, release)
 * - Dynamic curved SVG woven lanyard strap + metallic swivel clasp
 * - 3D double-sided card: click/tap or button to flip 180° (front ↔ back),
 *   fast flicks add natural spin, hover tilts with holographic specular glare.
 */
export default function LanyardIDCard({
  fullName = "A S M Maghferat Takmim",
  portraitSrc = "/assets/takmim-studio.jpg",
  logoSrc = "/logo.png",
  role = "Full-Stack Developer",
  skills = ["Next.js", "React", "Mobile", "AI / LLM", "WebGL", "UI/UX"],
}) {
  const containerRef = useRef(null);
  const cardWrapperRef = useRef(null);
  const card3DRef = useRef(null);
  const strapBackPathRef = useRef(null);
  const strapFrontPathRef = useRef(null);
  const strapTextPathRef = useRef(null);
  const claspGroupRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  // Physics state stored in refs for 60/120fps zero-rerender animation
  const physicsRef = useRef({
    // Displacement of the card's top clip from its resting position
    x: 0,
    y: -48, // Start slightly raised for entrance drop
    vx: 6, // Gentle initial sway
    vy: 0,
    // Angles in degrees
    rotZ: -7,
    vRotZ: 0,
    rotY: 0,
    vRotY: 0,
    targetFlipY: 0, // 0 for front, 180 for back (can increment by 180)
    rotX: 0,
    vRotX: 0,
    // Hover tilt target
    hoverRx: 0,
    hoverRy: 0,
    // Drag tracking
    dragging: false,
    pointerId: null,
    startPointerX: 0,
    startPointerY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    dragTargetX: 0,
    dragTargetY: 0,
    movedDistance: 0,
  });

  // Strap layout constants in SVG coordinate space (viewBox: 0 0 460 560)
  const SVG_W = 460;
  const ANCHOR_X = SVG_W / 2; // 230
  const ANCHOR_Y = -40; // Anchored above top edge so strap looks hung from top
  const REST_CLIP_Y = 148; // Where the metal clasp meets the card slot

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();
    let isInView = true;
    let isSettled = false;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const p = physicsRef.current;
      p.y = 0;
      p.vx = 0;
      p.rotZ = 0;
    }

    let waitingForPreloader =
      !prefersReduced &&
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("preloader-active");

    const releaseEntrance = () => {
      if (!waitingForPreloader) return;
      waitingForPreloader = false;
      isSettled = false;
      lastTime = performance.now();
      const p = physicsRef.current;
      if (!p.dragging) {
        p.x = 0;
        p.y = -48;
        p.vx = 7.5;
        p.vy = 0;
        p.rotZ = -8.5;
        p.vRotZ = 0;
      }
    };

    let fallbackTimer;
    if (waitingForPreloader) {
      window.addEventListener("preloader-reveal", releaseEntrance);
      window.addEventListener("preloader-done", releaseEntrance);
      fallbackTimer = setTimeout(releaseEntrance, 4000);
    }

    // Pause physics updates when the hero card is scrolled off-screen
    let observer;
    if (typeof IntersectionObserver !== "undefined" && containerRef.current) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInView = entry.isIntersecting;
          if (isInView) {
            lastTime = performance.now();
          }
        },
        { threshold: 0 }
      );
      observer.observe(containerRef.current);
    }

    const updateDOM = (p) => {
      // 1. Update card wrapper translation & pendulum Z rotation
      if (cardWrapperRef.current) {
        cardWrapperRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotateZ(${p.rotZ.toFixed(2)}deg)`;
      }

      // 2. Update 3D inner card X/Y rotation (flip + hover + twist)
      if (card3DRef.current) {
        card3DRef.current.style.transform = `rotateX(${p.rotX.toFixed(2)}deg) rotateY(${p.rotY.toFixed(2)}deg)`;
      }

      // 3. Update SVG Lanyard Strap Paths (two overlapping ribbons forming a V-lanyard)
      const clipX = ANCHOR_X + p.x;
      const clipY = REST_CLIP_Y + p.y;

      // Control points bend subtly with inertia/swing
      const bendX = p.x * 0.42 - p.vx * 1.4;
      const midY = (ANCHOR_Y + clipY) * 0.52;

      // Left/back ribbon going down to clip
      const dBack = `M ${ANCHOR_X - 38} ${ANCHOR_Y} Q ${ANCHOR_X - 18 + bendX * 0.85} ${midY}, ${clipX - 3} ${clipY - 12}`;
      // Right/front ribbon going down to clip
      const dFront = `M ${ANCHOR_X + 38} ${ANCHOR_Y} Q ${ANCHOR_X + 18 + bendX} ${midY}, ${clipX + 3} ${clipY - 12}`;
      // Text path along front ribbon
      const dText = `M ${ANCHOR_X + 38} ${ANCHOR_Y + 8} Q ${ANCHOR_X + 18 + bendX} ${midY}, ${clipX + 3} ${clipY - 18}`;

      if (strapBackPathRef.current) {
        strapBackPathRef.current.setAttribute("d", dBack);
      }
      if (strapFrontPathRef.current) {
        strapFrontPathRef.current.setAttribute("d", dFront);
      }
      if (strapTextPathRef.current) {
        strapTextPathRef.current.setAttribute("d", dText);
      }

      // 5. Update metallic clasp group position & angle
      if (claspGroupRef.current) {
        const strapAngle =
          (Math.atan2(clipX - ANCHOR_X, Math.max(40, clipY - ANCHOR_Y)) * -180) /
          Math.PI;
        const claspRot = strapAngle * 0.65 + p.rotZ * 0.35;
        claspGroupRef.current.setAttribute(
          "transform",
          `translate(${clipX.toFixed(2)}, ${(clipY - 14).toFixed(2)}) rotate(${claspRot.toFixed(2)})`
        );
      }
    };

    if (waitingForPreloader) {
      updateDOM(physicsRef.current);
    }

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      if (!isInView || document.hidden || waitingForPreloader) return;

      const dt = Math.min((now - lastTime) / 1000, 0.033); // cap dt for tab switches
      lastTime = now;
      const step = dt * 60; // normalized to 60fps
      const p = physicsRef.current;

      if (p.dragging) {
        isSettled = false;
        // Elastic follow toward pointer target
        const follow = Math.min(1, 0.32 * step);
        const prevX = p.x;
        const prevY = p.y;
        p.x += (p.dragTargetX - p.x) * follow;
        p.y += (p.dragTargetY - p.y) * follow;

        // Track velocity for release momentum
        p.vx = (p.x - prevX) / Math.max(0.2, step);
        p.vy = (p.y - prevY) / Math.max(0.2, step);

        // Natural swing angle while dragging
        const targetZ = Math.max(-28, Math.min(28, -p.x * 0.14 - p.vx * 1.15));
        p.rotZ += (targetZ - p.rotZ) * Math.min(1, 0.22 * step);
        p.vRotZ = 0;

        // Subtle twist along Y axis when pulling horizontally
        const twistY = Math.max(-32, Math.min(32, p.vx * 2.4));
        const targetY = p.targetFlipY + twistY;
        p.rotY += (targetY - p.rotY) * Math.min(1, 0.16 * step);
        p.vRotY = p.vx * 1.6;

        // Subtle forward/back tilt when pulling vertically
        const targetX = Math.max(-18, Math.min(18, p.vy * 1.2));
        p.rotX += (targetX - p.rotX) * Math.min(1, 0.18 * step);
        p.vRotX = 0;
      } else {
        const goalY = p.targetFlipY + p.hoverRy;
        const goalX = p.hoverRx;

        // Skip DOM/SVG writes when card is completely at rest
        const atRest =
          Math.abs(p.x) < 0.02 &&
          Math.abs(p.y) < 0.02 &&
          Math.abs(p.vx) < 0.02 &&
          Math.abs(p.vy) < 0.02 &&
          Math.abs(p.rotZ) < 0.02 &&
          Math.abs(p.vRotZ) < 0.02 &&
          Math.abs(goalY - p.rotY) < 0.02 &&
          Math.abs(p.vRotY) < 0.02 &&
          Math.abs(goalX - p.rotX) < 0.02 &&
          Math.abs(p.vRotX) < 0.02;

        if (atRest) {
          if (!isSettled) {
            p.x = 0;
            p.y = 0;
            p.vx = 0;
            p.vy = 0;
            p.rotZ = 0;
            p.vRotZ = 0;
            p.rotY = goalY;
            p.vRotY = 0;
            p.rotX = goalX;
            p.vRotX = 0;
            updateDOM(p);
            isSettled = true;
          }
          return;
        }
        isSettled = false;

        // Spring-damper physics back to resting hanging position (0, 0)
        const kPos = 0.055;
        const dPos = 0.89;
        p.vx = (p.vx - p.x * kPos * step) * Math.pow(dPos, step);
        p.vy = (p.vy - p.y * kPos * step) * Math.pow(dPos, step);
        p.x += p.vx * step;
        p.y += p.vy * step;

        // Pendulum Z rotation coupled to horizontal acceleration
        const targetZ = -p.x * 0.11 - p.vx * 0.55;
        const kZ = 0.08;
        const dZ = 0.88;
        p.vRotZ = (p.vRotZ + (targetZ - p.rotZ) * kZ * step) * Math.pow(dZ, step);
        p.rotZ += p.vRotZ * step;

        // Y-axis flip / spin spring toward targetFlipY + hoverRy
        const kY = 0.075;
        const dY = 0.86;
        p.vRotY = (p.vRotY + (goalY - p.rotY) * kY * step) * Math.pow(dY, step);
        p.rotY += p.vRotY * step;

        // X-axis hover tilt spring
        const kX = 0.1;
        const dX = 0.84;
        p.vRotX = (p.vRotX + (goalX - p.rotX) * kX * step) * Math.pow(dX, step);
        p.rotX += p.vRotX * step;
      }

      updateDOM(p);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("preloader-reveal", releaseEntrance);
      window.removeEventListener("preloader-done", releaseEntrance);
      clearTimeout(fallbackTimer);
    };
  }, []);

  const handlePointerDown = (e) => {
    // Ignore if user clicked the dedicated flip button
    if (e.target.closest("[data-flip-btn]")) return;

    const p = physicsRef.current;
    p.dragging = true;
    p.pointerId = e.pointerId;
    p.startPointerX = e.clientX;
    p.startPointerY = e.clientY;
    p.lastPointerX = e.clientX;
    p.lastPointerY = e.clientY;
    p.dragTargetX = p.x;
    p.dragTargetY = p.y;
    p.movedDistance = 0;

    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const p = physicsRef.current;

    if (p.dragging && p.pointerId === e.pointerId) {
      const dx = e.clientX - p.lastPointerX;
      const dy = e.clientY - p.lastPointerY;
      p.lastPointerX = e.clientX;
      p.lastPointerY = e.clientY;
      p.movedDistance += Math.hypot(dx, dy);

      // Clamp pull radius so the lanyard stretches realistically without leaving screen
      const nextX = p.dragTargetX + dx;
      const nextY = p.dragTargetY + dy;
      p.dragTargetX = Math.max(-145, Math.min(145, nextX));
      p.dragTargetY = Math.max(-75, Math.min(130, nextY));
      return;
    }

    // Hover 3D tilt when not dragging
    if (cardWrapperRef.current) {
      const rect = cardWrapperRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      p.hoverRy = nx * 18;
      p.hoverRx = -ny * 14;
    }
  };

  const handlePointerUp = (e) => {
    const p = physicsRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;

    p.dragging = false;
    p.pointerId = null;
    setIsDragging(false);

    // If it was a clean click/tap (minimal drag), flip the ID card 180°
    if (p.movedDistance < 7) {
      triggerFlip();
    } else if (Math.abs(p.vx) > 12) {
      // Strong flick horizontally adds a playful full 360° spin!
      p.targetFlipY += p.vx > 0 ? 360 : -360;
    }
  };

  const handlePointerLeave = () => {
    const p = physicsRef.current;
    if (!p.dragging) {
      p.hoverRx = 0;
      p.hoverRy = 0;
    }
  };

  const triggerFlip = () => {
    const p = physicsRef.current;
    p.targetFlipY += 180;
    // Small tactile bounce impulse when flipping
    p.vy -= 1.8;
    p.vRotZ += (Math.random() > 0.5 ? 1 : -1) * 1.4;
    setIsFlipped((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[440px] lg:max-w-[460px] flex flex-col items-center select-none"
    >
      {/* Ambient Electric-Lime Halo */}
      <div
        aria-hidden="true"
        className="absolute top-28 inset-x-6 bottom-10 rounded-[2.5rem] bg-gradient-to-tr from-lime/20 via-transparent to-mint/15 blur-3xl pointer-events-none"
      />

      {/* Hanging Stage: Lanyard SVG (desktop only) + Physical Card */}
      <div className="relative w-full h-[465px] sm:h-[495px] lg:h-[575px] flex justify-center overflow-visible">
        {/* Dynamic Woven Lanyard Strap + Metal Swivel Clasp (Hidden on mobile/tablet) */}
        <svg
          viewBox="0 0 460 560"
          className="hidden lg:block absolute -top-20 left-1/2 -translate-x-1/2 w-[460px] h-[560px] pointer-events-none overflow-visible z-20"
          aria-hidden="true"
        >
          <defs>
            {/* Subtle woven fabric diagonal pattern */}
            <pattern
              id="lanyardWeave"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill="#0d1713" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke="rgba(200,255,46,0.14)"
                strokeWidth="1.5"
              />
            </pattern>

            <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6c7d75" />
              <stop offset="45%" stopColor="#d7e2dc" />
              <stop offset="75%" stopColor="#3c4c45" />
              <stop offset="100%" stopColor="#9aaea5" />
            </linearGradient>

            <linearGradient id="strapShadow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#070d0a" />
              <stop offset="100%" stopColor="#14261e" />
            </linearGradient>

            <path
              id="lanyardTextPath"
              ref={strapTextPathRef}
              d="M 268 -32 Q 248 54, 233 130"
              fill="none"
            />
          </defs>

          {/* Back Ribbon (gives realistic two-strap V-lanyard depth) */}
          <path
            ref={strapBackPathRef}
            d="M 192 -40 Q 212 54, 227 136"
            fill="none"
            stroke="url(#strapShadow)"
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Front Woven Ribbon */}
          <path
            ref={strapFrontPathRef}
            d="M 268 -40 Q 248 54, 233 136"
            fill="none"
            stroke="url(#lanyardWeave)"
            strokeWidth="24"
            strokeLinecap="round"
          />

          {/* Subtle Electric-Lime Stitching along Front Ribbon */}
          <path
            d="M 268 -40 Q 248 54, 233 136"
            fill="none"
            stroke="rgba(200,255,46,0.32)"
            strokeWidth="24"
            strokeDasharray="1 180"
            strokeLinecap="round"
            opacity="0"
          />

          {/* Printed Text on Lanyard Strap */}
          <text
            fill="#c8ff2e"
            fontSize="7.5"
            fontWeight="700"
            letterSpacing="2.4"
            opacity="0.72"
            fontFamily="var(--font-mono), monospace"
          >
            <textPath href="#lanyardTextPath" startOffset="14%">
              TAKMIM · STUDIO PASS ·
            </textPath>
          </text>

          {/* Metallic Crimp + Swivel Lobster Clasp Assembly */}
          <g ref={claspGroupRef} transform="translate(230, 134)">
            {/* Dark strap collar crimp */}
            <rect
              x="-14"
              y="-14"
              width="28"
              height="14"
              rx="3"
              fill="#0b1511"
              stroke="rgba(200,255,46,0.4)"
              strokeWidth="1.2"
            />
            <line
              x1="-9"
              y1="-7"
              x2="9"
              y2="-7"
              stroke="#c8ff2e"
              strokeWidth="1.2"
              opacity="0.7"
            />
            {/* Metal D-ring swivel */}
            <rect
              x="-10"
              y="0"
              width="20"
              height="9"
              rx="4"
              fill="none"
              stroke="url(#metalGrad)"
              strokeWidth="3"
            />
            {/* Swivel barrel */}
            <rect
              x="-4.5"
              y="8"
              width="9"
              height="10"
              rx="3"
              fill="url(#metalGrad)"
            />
            {/* Lower hook clip entering card slot */}
            <path
              d="M -6 17 C -9 26, -5 34, 0 34 C 5 34, 9 26, 6 17"
              fill="none"
              stroke="url(#metalGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Center rivet highlight */}
            <circle cx="0" cy="13" r="1.8" fill="#08100d" />
          </g>
        </svg>

        {/* Physical Hanging ID Card Container */}
        <div
          ref={cardWrapperRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          data-cursor="HELLO"
          data-cursor-size="sm"
          style={{
            perspective: "1300px",
            transformOrigin: "50% 0%",
            touchAction: "none",
          }}
          className={`relative mt-2 lg:mt-[76px] w-[300px] sm:w-[330px] h-[445px] sm:h-[475px] z-10 will-change-transform ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* 3D Flippable Inner Card */}
          <div
            ref={card3DRef}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full h-full will-change-transform"
          >
            {/* ==================== FRONT OF ID CARD (Matte Black Titanium Unibody) ==================== */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "linear-gradient(140deg, rgba(255,255,255,0.52) 0%, rgba(168,186,178,0.22) 18%, rgba(20,30,26,0.92) 44%, rgba(200,255,46,0.34) 68%, rgba(226,238,232,0.45) 86%, rgba(14,22,19,0.95) 100%)",
              }}
              className="absolute inset-0 rounded-[1.75rem] p-[2px] shadow-[0_34px_70px_-14px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)] overflow-hidden"
            >
              {/* Anodized Matte Black Titanium Body */}
              <div
                style={{
                  background:
                    "linear-gradient(165deg, #16211c 0%, #0b120f 45%, #070c0a 100%)",
                }}
                className="relative w-full h-full rounded-[1.64rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.9)] overflow-hidden flex flex-col p-3"
              >
                {/* Ultra-Fine Horizontal Brushed Anodized Metal Sheen (Border/Body only) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.07] pointer-events-none"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 3px)",
                  }}
                />

                {/* Precision Machined Lanyard Punch Slot */}
                <div className="relative z-20 flex items-center justify-center pt-0.5 pb-2.5">
                  <div className="w-14 h-3 rounded-full bg-[#030605] border border-white/15 shadow-[inset_0_2px_4px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.14)]" />
                </div>

                {/* Full-Bleed Crisp Portrait Frame with Hairline Titanium Rim */}
                <div className="relative z-10 flex-1 w-full rounded-[1.2rem] overflow-hidden bg-[#060b09] ring-1 ring-white/12 shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
                  <Image
                    src={portraitSrc}
                    alt={fullName}
                    fill
                    priority
                    draggable={false}
                    sizes="(max-width: 640px) 300px, 330px"
                    className="object-cover object-top scale-[1.03] pointer-events-none"
                  />

                  {/* Clean Deep Studio Bottom Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070d0a] via-[#070d0a]/20 to-transparent pointer-events-none" />

                  {/* Subtle Engraved Identity Footer */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-lime/90 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        {role}
                      </p>
                      <p className="font-display text-[1.12rem] font-bold text-[#f4f2eb] leading-tight mt-0.5 tracking-[-0.01em]">
                        {fullName}
                      </p>
                    </div>

                    {/* Minimal Etched Metal Monogram Chip */}
                    <div className="w-8 h-8 rounded-lg bg-[#0a130f]/80 backdrop-blur-sm border border-white/15 p-1.5 flex items-center justify-center flex-shrink-0 shadow-md">
                      <Image
                        src={logoSrc}
                        alt="Monogram"
                        width={22}
                        height={22}
                        draggable={false}
                        className="w-full h-full object-contain opacity-90 pointer-events-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ==================== BACK OF ID CARD (Matte Black Titanium Unibody) ==================== */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background:
                  "linear-gradient(140deg, rgba(255,255,255,0.52) 0%, rgba(168,186,178,0.22) 18%, rgba(20,30,26,0.92) 44%, rgba(200,255,46,0.34) 68%, rgba(226,238,232,0.45) 86%, rgba(14,22,19,0.95) 100%)",
              }}
              className="absolute inset-0 rounded-[1.75rem] p-[2px] shadow-[0_34px_70px_-14px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)] overflow-hidden"
            >
              <div
                style={{
                  background:
                    "linear-gradient(165deg, #16211c 0%, #0b120f 45%, #070c0a 100%)",
                }}
                className="relative w-full h-full rounded-[1.64rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.9)] overflow-hidden flex flex-col justify-between pb-4"
              >
                {/* Fine Brushed Metal Texture */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.07] pointer-events-none"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 3px)",
                  }}
                />

                {/* Top Punch Slot + Realistic Glossy Black Magnetic Stripe */}
                <div className="relative z-10 w-full">
                  <div className="flex items-center justify-center pt-3.5 pb-3">
                    <div className="w-14 h-3 rounded-full bg-[#030605] border border-white/15 shadow-[inset_0_2px_4px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.14)]" />
                  </div>

                  {/* Magnetic Access Stripe */}
                  <div className="w-full h-9 bg-gradient-to-r from-[#040706] via-[#121a17] to-[#040706] border-y border-white/10 shadow-inner" />
                </div>

                {/* Center Identity + Stack */}
                <div className="relative z-10 px-4 flex flex-col items-center text-center my-auto">
                  <div className="w-11 h-11 rounded-xl bg-[#0e1a15] border border-white/15 p-2 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                    <Image
                      src={logoSrc}
                      alt="Monogram"
                      width={32}
                      height={32}
                      draggable={false}
                      className="w-full h-full object-contain pointer-events-none"
                    />
                  </div>

                  <p className="font-display text-base font-bold text-[#f4f2eb] mt-2.5 tracking-tight">
                    {fullName}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-lime/90 mt-0.5">
                    ALL-ACCESS CREATOR PASS
                  </p>

                  <div className="flex flex-wrap justify-center gap-1.5 mt-3.5">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[9.5px] text-[#d5ded9]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Metallic Barcode & Clearance */}
                <div className="relative z-10 px-4">
                  <div className="rounded-xl bg-[#060b09]/90 border border-white/10 p-3 space-y-2">
                    <div className="flex items-center justify-between text-[9.5px] font-mono">
                      <span className="text-[#6c7d75] flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-lime" />
                        CLEARANCE
                      </span>
                      <span className="text-[#f4f2eb] tracking-wider">WEB · MOBILE · AI</span>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex flex-col items-center gap-1.5">
                      {/* Decorative Barcode on Back */}
                      <div className="flex items-end justify-center gap-[2.5px] h-7 w-full opacity-85" aria-hidden="true">
                        {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2].map(
                          (w, i) => (
                            <span
                              key={i}
                              style={{ width: `${w}px` }}
                              className={`h-full rounded-[0.5px] ${
                                i % 6 === 0 ? "bg-lime" : "bg-[#f4f2eb]/75"
                              }`}
                            />
                          )
                        )}
                      </div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#6c7d75]">
                        IF FOUND, HIRE FOR YOUR NEXT PRODUCT
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Interactive Hint & Quick 180° Flip Pill */}
      <div className="relative z-20 -mt-2 flex items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full atelier-card font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
          <Move className="w-3 h-3 text-gold" />
          Drag to swing
        </span>

        <button
          type="button"
          data-flip-btn
          onClick={triggerFlip}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full atelier-card font-mono text-[10px] uppercase tracking-wider text-ink hover:text-gold hover:border-strong transition-colors cursor-pointer"
        >
          <RotateCw
            className={`w-3 h-3 text-gold transition-transform duration-300 ${
              isFlipped ? "rotate-180" : ""
            }`}
          />
          {isFlipped ? "Front Side" : "Flip 180°"}
        </button>
      </div>
    </div>
  );
}
