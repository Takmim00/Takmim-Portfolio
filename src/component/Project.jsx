"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Github,
  LayoutGrid,
  Orbit,
  Pause,
  Play,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { SlideSwapText } from "./KineticText";

gsap.registerPlugin(ScrollTrigger);

function getCleanHost(url) {
  if (!url) return "live-app";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "live-app";
  }
}

export default function Project() {
  const { portfolioData } = usePortfolio();
  const rawProjects = portfolioData?.projects || [];

  const uniqueProjects = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const item of rawProjects) {
      const key = `${(item.title || "").toLowerCase().trim()}`;
      if (!seen.has(key)) {
        seen.add(key);
        list.push(item);
      }
    }
    return list;
  }, [rawProjects]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("cinema"); // "cinema" | "ring" | "grid"
  const [cinemaIndex, setCinemaIndex] = useState(0);
  const [cinemaProgress, setCinemaProgress] = useState(0);

  // 3D Ring state
  const [rotationSteps, setRotationSteps] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHoveringRing, setIsHoveringRing] = useState(false);
  const [ringRadius, setRingRadius] = useState(320);
  const dragStartX = useRef(null);

  // Scroll Cinema track ref & 3D Ring scroll ref
  const cinemaTrackRef = useRef(null);
  const ringTrackRef = useRef(null);

  const categories = useMemo(() => {
    const set = new Set(["All"]);
    uniqueProjects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [uniqueProjects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return uniqueProjects;
    return uniqueProjects.filter(
      (p) => (p.category || "").toLowerCase() === activeCategory.toLowerCase()
    );
  }, [uniqueProjects, activeCategory]);

  // Featured projects for pinned scroll cinema (cap at 6 for smooth scroll length)
  const cinemaProjects = useMemo(
    () => filteredProjects.slice(0, 6),
    [filteredProjects]
  );

  const count = filteredProjects.length;
  const angleStep = count > 0 ? 360 / count : 90;

  // Responsive 3D orbital radius
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setRingRadius(185);
      else if (w < 1024) setRingRadius(265);
      else setRingRadius(345);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius, { passive: true });
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  // Reset states when category changes
  useEffect(() => {
    setRotationSteps(0);
    setCinemaIndex(0);
    setCinemaProgress(0);
  }, [activeCategory]);

  // GSAP ScrollTrigger Cinema Progress (Desktop >= 1024px, paired with CSS sticky)
  useEffect(() => {
    if (viewMode !== "cinema" || cinemaProjects.length <= 1) return;
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const el = cinemaTrackRef.current;
    if (!el) return;

    const totalSteps = cinemaProjects.length;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 14%",
      end: "bottom bottom",
      scrub: 0.4,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        setCinemaProgress(p);
        const idx = Math.min(
          totalSteps - 1,
          Math.max(0, Math.round(p * (totalSteps - 1)))
        );
        setCinemaIndex(idx);
      },
    });

    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      clearTimeout(timer);
      trigger.kill();
    };
  }, [viewMode, cinemaProjects.length, activeCategory]);

  // Refresh ScrollTrigger whenever viewMode changes
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 140);
    return () => clearTimeout(t);
  }, [viewMode]);

  // Scroll-driven rotation for 3D Ring mode
  useEffect(() => {
    if (viewMode !== "ring" || count <= 1) return;
    if (typeof window === "undefined") return;
    const el = ringTrackRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 25%",
      onUpdate: (self) => {
        const targetStep = Math.round(self.progress * (count - 1));
        setRotationSteps((prev) => {
          const prevMod = ((prev % count) + count) % count;
          if (prevMod === targetStep) return prev;
          return targetStep;
        });
      },
    });

    return () => trigger.kill();
  }, [viewMode, count, activeCategory]);

  // Smooth auto-orbit when in ring mode
  useEffect(() => {
    if (viewMode !== "ring" || !autoRotate || isHoveringRing || count <= 1) {
      return;
    }
    const timer = setInterval(() => {
      setRotationSteps((prev) => prev + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [viewMode, autoRotate, isHoveringRing, count]);

  const activeIndex =
    count > 0 ? ((rotationSteps % count) + count) % count : 0;
  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];
  const currentCinemaProject =
    cinemaProjects[cinemaIndex] || cinemaProjects[0];

  const stepRing = (delta) => setRotationSteps((prev) => prev + delta);

  const focusIndex = (targetIdx) => {
    if (count <= 1) return;
    let diff = targetIdx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setRotationSteps((prev) => prev + diff);
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      stepRing(dx < 0 ? 1 : -1);
    }
  };

  const currentRotationDeg = -rotationSteps * angleStep;

  return (
    <section id="project" className="py-14 sm:py-20 relative">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 space-y-10">
        {/* Header, Category Filter & Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-gold">
              03 // SELECTED PROJECTS
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.1]"
            >
              Platforms engineered for{" "}
              <span className="font-serif italic font-normal text-gold tracking-normal whitespace-nowrap">
                speed, scale
              </span>{" "}
              &amp; clarity.
            </motion.h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-full atelier-card">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      active
                        ? "bg-lime text-[#08100D] font-semibold"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* View Switcher */}
            <div className="inline-flex items-center p-1 rounded-full atelier-card">
              <button
                type="button"
                onClick={() => setViewMode("cinema")}
                aria-label="Pinned Scroll Cinema View"
                className={`px-3 py-1.5 rounded-full text-xs font-mono inline-flex items-center gap-1.5 transition-all ${
                  viewMode === "cinema"
                    ? "bg-gold-soft text-gold border border-strong"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Scroll</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("ring")}
                aria-label="3D Orbital Ring View"
                className={`px-3 py-1.5 rounded-full text-xs font-mono inline-flex items-center gap-1.5 transition-all ${
                  viewMode === "ring"
                    ? "bg-gold-soft text-gold border border-strong"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>3D Ring</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid View"
                className={`px-3 py-1.5 rounded-full text-xs font-mono inline-flex items-center gap-1.5 transition-all ${
                  viewMode === "grid"
                    ? "bg-gold-soft text-gold border border-strong"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>All</span>
              </button>
            </div>
          </div>
        </div>

        {/* MODE 1: BAMBUK-INSPIRED STICKY SCROLL CINEMA */}
        {viewMode === "cinema" && cinemaProjects.length > 0 && (
          <div className="relative">
            {/* Desktop Sticky Scroll Track */}
            <div
              ref={cinemaTrackRef}
              style={{
                minHeight:
                  cinemaProjects.length > 1
                    ? `${cinemaProjects.length * 72}vh`
                    : "auto",
              }}
              className="hidden lg:block relative"
            >
              <div className="sticky top-24">
              <div className="rounded-[2rem] atelier-card p-6 xl:p-8 border-strong/30 overflow-hidden">
                {/* Top Cinema Telemetry Bar */}
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-hairline">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-gold tracking-[0.22em]">
                      SCROLL SHOWCASE //{" "}
                      {String(cinemaIndex + 1).padStart(2, "0")} /{" "}
                      {String(cinemaProjects.length).padStart(2, "0")}
                    </span>
                    <div className="w-36 h-[3px] rounded-full bg-hairline overflow-hidden">
                      <div
                        style={{
                          width: `${Math.max(
                            8,
                            cinemaProgress * 100
                          )}%`,
                        }}
                        className="h-full bg-lime transition-[width] duration-100 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Quick Jump Pills */}
                  <div className="flex items-center gap-1.5">
                    {cinemaProjects.map((p, idx) => (
                      <button
                        key={p.id || idx}
                        type="button"
                        onClick={() => setCinemaIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === cinemaIndex
                            ? "w-8 bg-lime shadow-gold"
                            : "w-2 bg-ink-muted/35 hover:bg-gold/60"
                        }`}
                        aria-label={`View ${p.title}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Split Cinema Viewport */}
                <div className="grid grid-cols-12 gap-8 items-center">
                  {/* Left: Layered Scrubbed Visual Stage (7 cols) */}
                  <div
                    data-cursor="VIEW"
                    className="col-span-7 relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#08100D] border border-hairline"
                  >
                    {cinemaProjects.map((proj, idx) => {
                      const isActive = idx === cinemaIndex;
                      const isPast = idx < cinemaIndex;
                      return (
                        <div
                          key={proj.id || idx}
                          style={{
                            opacity: isActive ? 1 : 0,
                            transform: isActive
                              ? "scale(1) translateY(0%)"
                              : isPast
                                ? "scale(0.95) translateY(-6%)"
                                : "scale(1.06) translateY(8%)",
                            pointerEvents: isActive ? "auto" : "none",
                          }}
                          className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        >
                          <Link
                            href={`/project/${proj.id}`}
                            className="block relative w-full h-full group"
                          >
                            <Image
                              src={proj.image || "/assets/coding.jpg"}
                              alt={proj.title}
                              fill
                              priority={idx === 0}
                              loading="eager"
                              sizes="(max-width: 1280px) 55vw, 700px"
                              className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#08100D]/85 via-[#08100D]/15 to-transparent" />
                            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono">
                              <span className="px-3 py-1 rounded-full bg-[#08100D]/80 backdrop-blur-md border border-lime/30 text-lime uppercase tracking-wider">
                                {proj.category || "PROJECT"}
                              </span>
                              <span className="px-3 py-1 rounded-full bg-[#08100D]/75 backdrop-blur-md border border-hairline text-[#F4F2EB]/85">
                                {getCleanHost(proj.liveLink)} ·{" "}
                                {proj.year || "2025"}
                              </span>
                            </div>
                          </Link>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right: Synchronized Editorial Details (5 cols) */}
                  <div className="col-span-5 space-y-5">
                    {currentCinemaProject && (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentCinemaProject.id || cinemaIndex}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -14 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="space-y-5"
                        >
                          <div className="space-y-2">
                            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                              {String(cinemaIndex + 1).padStart(2, "0")} //{" "}
                              {currentCinemaProject.role || "FULL-STACK LEAD"}
                            </p>
                            <Link
                              href={`/project/${currentCinemaProject.id}`}
                              className="group inline-flex items-start gap-2"
                            >
                              <h3 className="font-display text-3xl font-extrabold tracking-tight text-ink group-hover:text-gold transition-colors leading-tight">
                                {currentCinemaProject.title}
                              </h3>
                              <ArrowUpRight className="w-5 h-5 text-gold flex-shrink-0 mt-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                          </div>

                          <p className="text-sm text-ink-secondary leading-relaxed">
                            {currentCinemaProject.bifDescription ||
                              currentCinemaProject.description}
                          </p>

                          {currentCinemaProject.features &&
                            currentCinemaProject.features.length > 0 && (
                              <ul className="space-y-1.5 pt-1">
                                {currentCinemaProject.features
                                  .slice(0, 3)
                                  .map((feat, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-xs text-ink-secondary"
                                    >
                                      <Check className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                                      <span>{feat}</span>
                                    </li>
                                  ))}
                              </ul>
                            )}

                          <div className="flex flex-wrap gap-1.5">
                            {(currentCinemaProject.technology || [])
                              .slice(0, 6)
                              .map((tech, i) => (
                                <span
                                  key={i}
                                  className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-surface-elevated border border-hairline text-ink-secondary"
                                >
                                  {tech}
                                </span>
                              ))}
                          </div>

                          <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-2.5">
                            <Link
                              href={`/project/${currentCinemaProject.id}`}
                              data-cursor="OPEN"
                              className="group px-5 py-2.5 rounded-full text-xs font-semibold bg-lime text-[#08100D] shadow-gold inline-flex items-center gap-1.5"
                            >
                              <SlideSwapText>Case Study</SlideSwapText>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>

                            {currentCinemaProject.liveLink && (
                              <a
                                href={currentCinemaProject.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group px-4 py-2.5 rounded-full text-xs font-semibold bg-surface-elevated hover:border-strong border border-hairline text-ink inline-flex items-center gap-1.5 transition-colors"
                              >
                                <SlideSwapText>Live Demo</SlideSwapText>
                                <ExternalLink className="w-3.5 h-3.5 text-gold" />
                              </a>
                            )}

                            {currentCinemaProject.clientRepo && (
                              <a
                                href={currentCinemaProject.clientRepo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub Repository"
                                className="w-9 h-9 rounded-full bg-surface-elevated border border-hairline hover:border-strong text-ink-secondary hover:text-gold flex items-center justify-center transition-colors"
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </div>
                </div>
              </div>

              {/* Subtle bottom cue */}
              <div className="flex items-center justify-between pt-4 px-2 text-[11px] font-mono text-ink-muted">
                <span>KEEP SCROLLING TO MORPH PROJECTS</span>
                {filteredProjects.length > cinemaProjects.length && (
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className="text-gold hover:underline"
                  >
                    VIEW ALL {filteredProjects.length} PROJECTS →
                  </button>
                )}
              </div>
              </div>
            </div>

            {/* Mobile / Tablet Stacked Editorial Cards */}
            <div className="lg:hidden space-y-6">
              {cinemaProjects.map((project, index) => (
                <article
                  key={project.id || index}
                  className="rounded-3xl atelier-card overflow-hidden"
                >
                  <Link
                    href={`/project/${project.id}`}
                    className="block relative aspect-[16/9] w-full overflow-hidden border-b border-hairline"
                  >
                    <Image
                      src={project.image || "/assets/coding.jpg"}
                      alt={project.title}
                      fill
                      priority={index === 0}
                      loading="eager"
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                  </Link>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-gold uppercase">
                        {String(index + 1).padStart(2, "0")} //{" "}
                        {project.category || "PROJECT"}
                      </span>
                      <span className="text-ink-muted">
                        {project.year || "2025"}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {project.bifDescription || project.description}
                    </p>
                    <div className="pt-3 border-t border-hairline flex items-center justify-between">
                      <Link
                        href={`/project/${project.id}`}
                        className="px-4 py-2 rounded-full text-xs font-semibold bg-lime text-[#08100D] inline-flex items-center gap-1"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-gold inline-flex items-center gap-1"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* MODE 2: INTERACTIVE 3D ROTATING RING */}
        {viewMode === "ring" && count > 0 && (
          <div ref={ringTrackRef} className="space-y-8">
            <div
              onMouseEnter={() => setIsHoveringRing(true)}
              onMouseLeave={() => setIsHoveringRing(false)}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              data-cursor="DRAG"
              className="relative h-[370px] sm:h-[430px] w-full flex items-center justify-center ring-perspective select-none cursor-grab active:cursor-grabbing"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div
                  style={{
                    width: `${ringRadius * 2.15}px`,
                    height: `${ringRadius * 2.15}px`,
                    transform: "rotateX(77deg) translateZ(-95px)",
                  }}
                  className="rounded-full border border-gold/45 shadow-[0_0_64px_rgba(200,255,46,0.22),inset_0_0_40px_rgba(94,234,212,0.14)]"
                />
                <div
                  style={{
                    width: `${ringRadius * 1.45}px`,
                    height: `${ringRadius * 1.45}px`,
                    transform: "rotateX(77deg) translateZ(-95px)",
                  }}
                  className="absolute rounded-full border border-dashed border-gold/25"
                />
                <div className="absolute w-72 h-24 rounded-full bg-lime/15 blur-3xl translate-y-28" />
              </div>

              <motion.div
                animate={{ rotateY: currentRotationDeg }}
                transition={{
                  type: "spring",
                  stiffness: 72,
                  damping: 18,
                  mass: 1.1,
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-[260px] sm:w-[340px] md:w-[390px] h-[180px] sm:h-[224px] md:h-[252px] ring-stage-3d"
              >
                {filteredProjects.map((project, idx) => {
                  const cardAngle = idx * angleStep;
                  const isFocused = idx === activeIndex;
                  const num = String(idx + 1).padStart(2, "0");

                  return (
                    <div
                      key={project.id || idx}
                      onClick={() => focusIndex(idx)}
                      style={{
                        transform: `rotateY(${cardAngle}deg) translateZ(${ringRadius}px)`,
                      }}
                      className="absolute inset-0 cursor-pointer"
                    >
                      <div
                        className={`w-full h-full rounded-2xl overflow-hidden transition-all duration-500 border ${
                          isFocused
                            ? "border-lime/80 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85),0_0_34px_-6px_rgba(200,255,46,0.38)] scale-[1.03]"
                            : "border-hairline opacity-65 hover:opacity-90"
                        } bg-[#08100D]`}
                      >
                        <div className="px-3.5 py-2 border-b border-hairline bg-[#0B1410]/95 flex items-center justify-between text-[10px] font-mono text-ink-muted">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isFocused ? "bg-lime" : "bg-ink-muted/40"
                              }`}
                            />
                            <span className="text-lime/90">{num}</span>
                          </div>
                          <span className="truncate max-w-[160px]">
                            {getCleanHost(project.liveLink)}
                          </span>
                          <span>{project.year || "2025"}</span>
                        </div>

                        <div className="relative w-full h-[calc(100%-33px)] overflow-hidden">
                          <Image
                            src={project.image || "/assets/coding.jpg"}
                            alt={project.title}
                            fill
                            loading="eager"
                            sizes="(max-width: 640px) 260px, 390px"
                            className="object-cover object-center"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#08100D] via-[#08100D]/20 to-transparent" />
                          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                            <div>
                              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-lime">
                                {project.category || "PROJECT"}
                              </p>
                              <p className="font-display text-sm sm:text-base font-bold text-[#F4F2EB] leading-tight">
                                {project.title}
                              </p>
                            </div>
                            {isFocused && (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-lime text-[#08100D] font-semibold">
                                ACTIVE
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 max-w-2xl mx-auto">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepRing(-1)}
                  aria-label="Previous Project"
                  className="w-10 h-10 rounded-full atelier-card text-ink hover:text-gold flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepRing(1)}
                  aria-label="Next Project"
                  className="w-10 h-10 rounded-full atelier-card text-ink hover:text-gold flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className="px-3.5 h-10 rounded-full atelier-card text-xs font-mono text-ink-secondary hover:text-gold inline-flex items-center gap-1.5 transition-colors"
                >
                  {autoRotate ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-gold" />
                      <span>Orbiting</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-gold" />
                      <span>Paused</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                {filteredProjects.map((p, idx) => (
                  <button
                    key={p.id || idx}
                    type="button"
                    onClick={() => focusIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-8 bg-lime shadow-gold"
                        : "w-2 bg-ink-muted/35 hover:bg-gold/60"
                    }`}
                    aria-label={`Select ${p.title}`}
                  />
                ))}
              </div>

              <span className="hidden sm:inline font-mono text-[11px] text-ink-muted">
                DRAG OR CLICK RING TO ROTATE
              </span>
            </div>

            {activeProject && (
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id || activeIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl atelier-card p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                        <span className="text-gold font-semibold">
                          {String(activeIndex + 1).padStart(2, "0")} //{" "}
                          {(activeProject.category || "PROJECT").toUpperCase()}
                        </span>
                        {activeProject.role && (
                          <>
                            <span className="text-ink-muted">·</span>
                            <span className="text-ink-muted">
                              {activeProject.role}
                            </span>
                          </>
                        )}
                      </div>

                      <Link
                        href={`/project/${activeProject.id}`}
                        className="group inline-flex items-start gap-2"
                      >
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink group-hover:text-gold transition-colors">
                          {activeProject.title}
                        </h3>
                        <ArrowUpRight className="w-5 h-5 text-ink-muted group-hover:text-gold flex-shrink-0 mt-1.5" />
                      </Link>

                      <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {activeProject.bifDescription ||
                          activeProject.description}
                      </p>
                    </div>

                    <div className="lg:col-span-5 space-y-5 lg:border-l lg:border-hairline lg:pl-8">
                      <div className="flex flex-wrap gap-1.5">
                        {(activeProject.technology || [])
                          .slice(0, 7)
                          .map((tech, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-surface-elevated border border-hairline text-ink-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                      </div>

                      <div className="pt-3 border-t border-hairline flex flex-wrap items-center gap-2.5">
                        <Link
                          href={`/project/${activeProject.id}`}
                          className="group px-5 py-2.5 rounded-full text-xs font-semibold bg-lime text-[#08100D] shadow-gold inline-flex items-center gap-1.5"
                        >
                          <SlideSwapText>Case Study</SlideSwapText>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                        {activeProject.liveLink && (
                          <a
                            href={activeProject.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group px-4 py-2.5 rounded-full text-xs font-semibold bg-surface-elevated hover:border-strong border border-hairline text-ink inline-flex items-center gap-1.5"
                          >
                            <SlideSwapText>Live Demo</SlideSwapText>
                            <ExternalLink className="w-3.5 h-3.5 text-gold" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            )}
          </div>
        )}

        {/* MODE 3: CLEAN EDITORIAL ARCHIVE GRID */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                className="rounded-3xl atelier-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/project/${project.id}`}
                    data-cursor="VIEW"
                    className="block relative aspect-[16/10] w-full overflow-hidden border-b border-hairline group"
                  >
                    <Image
                      src={project.image || "/assets/coding.jpg"}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </Link>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-gold uppercase">
                        {String(index + 1).padStart(2, "0")} //{" "}
                        {project.category || "PROJECT"}
                      </span>
                      <span className="text-ink-muted">
                        {project.year || "2025"}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {project.bifDescription || project.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-hairline flex items-center justify-between gap-2">
                  <Link
                    href={`/project/${project.id}`}
                    className="text-xs font-semibold text-gold hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <div className="flex items-center gap-2">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-surface-elevated border border-hairline hover:border-strong flex items-center justify-center text-ink-secondary hover:text-gold"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.clientRepo && (
                      <a
                        href={project.clientRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-surface-elevated border border-hairline hover:border-strong flex items-center justify-center text-ink-secondary hover:text-gold"
                        aria-label="GitHub"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
