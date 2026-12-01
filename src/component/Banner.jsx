"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { usePortfolio } from "../context/PortfolioContext";
import { GlyphScrambleText, SlideSwapText } from "./KineticText";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  "FULL-STACK ARCHITECTURE",
  "NEXT.JS & REACT",
  "MOBILE APPS",
  "AI & LLM SYSTEMS",
  "INTERACTIVE WEBGL",
  "CREATIVE UI/UX",
  "HIGH-PERFORMANCE APIs",
];

export default function Banner() {
  const { portfolioData } = usePortfolio();
  const personal = portfolioData?.personal || {};
  const social = portfolioData?.social || {};
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const portraitRef = useRef(null);
  const marqueeRef = useRef(null);

  const titles =
    personal.titles && personal.titles.length > 0
      ? personal.titles
      : [
          "Full-Stack Developer",
          "Web & Mobile App Architect",
          "AI & Automation Engineer",
          "UI/UX Product Builder",
        ];

  const socialLinks = [
    { icon: FaLinkedin, href: social.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: social.github, label: "GitHub" },
    { icon: FaXTwitter, href: social.twitter, label: "X" },
    { icon: FaInstagram, href: social.instagram, label: "Instagram" },
    { icon: FaDiscord, href: social.discord, label: "Discord" },
    { icon: FaFacebook, href: social.facebook, label: "Facebook" },
  ].filter((item) => item.href);

  const fullName = personal.name || "A S M Maghferat Takmim";
  const portraitSrc = personal.profileImage || "/assets/takmim-studio.jpg";
  const logoSrc = personal.logo || "/logo.png";

  // GSAP ScrollTrigger Parallax Choreography
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(leftColRef.current, {
        y: -70,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(portraitRef.current, {
        y: -115,
        scale: 0.94,
        rotate: -2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to(marqueeRef.current, {
        x: -90,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  const scrollToTarget = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] pt-24 sm:pt-28 pb-4 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle Architectural Grid Mask */}
      <div
        aria-hidden="true"
        className="absolute inset-0 atelier-grid-mask pointer-events-none"
      />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 relative z-10 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 cols): Awwwards Editorial Typography */}
          <div ref={leftColRef} className="lg:col-span-7 space-y-7 will-change-transform">
            {/* Personal Identity Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full atelier-card"
            >
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <span className="text-xs font-medium text-ink">{fullName}</span>
              <span className="h-3 w-px bg-gold/30" />
              <span className="text-[11px] font-mono text-gold uppercase tracking-wider">
                {personal.experience || "4+ Years"} Exp
              </span>
            </motion.div>

            {/* Editorial Syne + Italic Instrument Serif Contrast Headline */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.35rem] font-extrabold tracking-[-0.035em] leading-[1.02] text-ink">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    Crafting{" "}
                    <span className="font-serif italic font-normal text-gold tracking-normal">
                      Scalable
                    </span>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.8,
                      delay: 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    Web, Mobile &amp;{" "}
                    <span className="font-serif italic font-normal text-gold tracking-normal">
                      AI
                    </span>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.8,
                      delay: 0.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    Digital Products<span className="text-gold">.</span>
                  </motion.span>
                </span>
              </h1>

              {/* Algorithmic Glyph Scramble Role Line */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="flex items-center gap-2.5 pt-1"
              >
                <Terminal className="w-4 h-4 text-gold flex-shrink-0" />
                <GlyphScrambleText
                  phrases={titles}
                  className="font-mono text-xs sm:text-base text-gold font-medium tracking-wide"
                />
              </motion.div>
            </div>

            {/* Crisp Professional Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-sm sm:text-base md:text-[1.06rem] text-ink-secondary max-w-xl leading-relaxed"
            >
              {personal.bio ||
                "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications that deliver clean UI/UX, strong architecture, and reliable performance."}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#project"
                onClick={(e) => scrollToTarget(e, "project")}
                data-cursor="WORK"
                className="group px-6 py-3.5 rounded-full font-semibold text-sm bg-lime text-[#08100D] shadow-gold hover:brightness-105 transition-all inline-flex items-center gap-2"
              >
                <SlideSwapText>Explore Selected Work</SlideSwapText>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {personal.resume && (
                <a
                  href={personal.resume}
                  download="Takmim_Resume.pdf"
                  data-cursor="CV"
                  className="group px-6 py-3.5 rounded-full font-semibold text-sm atelier-card text-ink inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-gold" />
                  <SlideSwapText>Download Resume</SlideSwapText>
                </a>
              )}
            </motion.div>

            {/* Proof Strip + Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-hairline max-w-xl"
            >
              <div className="flex items-center gap-6">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-ink">
                    {personal.experience || "4+"}
                  </p>
                  <p className="text-[10px] font-mono text-ink-muted tracking-wider mt-0.5">
                    YEARS EXP
                  </p>
                </div>
                <div className="h-8 w-px bg-hairline" />
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-gold">
                    Web · AI
                  </p>
                  <p className="text-[10px] font-mono text-ink-muted tracking-wider mt-0.5">
                    FULL-STACK CRAFT
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full atelier-card text-ink-secondary hover:text-gold flex items-center justify-center transition-all hover:-translate-y-0.5"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Interactive Parallax Studio Portrait */}
          <motion.div
            ref={portraitRef}
            initial={{ opacity: 0, scale: 0.94, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end will-change-transform"
          >
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              data-cursor="HELLO"
              style={{ perspective: "1100px" }}
              className="relative w-full max-w-[460px] lg:max-w-[500px]"
            >
              {/* Ambient Electric-Lime Halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-lime/20 via-transparent to-mint/15 blur-2xl pointer-events-none"
              />

              <motion.div
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative rounded-[2rem] atelier-card p-3 border-strong/40"
              >
                <div className="relative aspect-[3/3.65] w-full rounded-[1.5rem] overflow-hidden bg-[#08100D] border border-hairline">
                  <Image
                    src={portraitSrc}
                    alt={fullName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 500px"
                    className="object-cover object-top scale-[1.03]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#08100D] via-[#08100D]/20 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-lime/15 rounded-[1.5rem] pointer-events-none" />

                  {/* Top-Right Monogram */}
                  <div className="absolute top-3.5 right-3.5 w-11 h-11 rounded-2xl bg-[#08100D]/80 backdrop-blur-md border border-lime/35 p-1.5 flex items-center justify-center shadow-lg">
                    <Image
                      src={logoSrc}
                      alt="MT Monogram"
                      width={32}
                      height={32}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Bottom Studio Caption */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" />
                        DESIGN &amp; ENGINEERING
                      </p>
                      <p className="font-display text-lg font-bold text-[#F4F2EB] mt-0.5 leading-tight">
                        {fullName}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Kinetic Editorial Ticker + Scroll Cue */}
      <div className="relative z-10 mt-12 space-y-5">
        <div className="flex justify-center">
          <a
            href="#about"
            onClick={(e) => scrollToTarget(e, "about")}
            className="group inline-flex items-center gap-2.5 text-ink-muted hover:text-gold transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
              Scroll to Experience
            </span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-8 rounded-full border border-hairline group-hover:border-strong flex items-center justify-center"
            >
              <ArrowDown className="w-3 h-3 text-gold" />
            </motion.span>
          </a>
        </div>

        <div className="border-y border-hairline bg-surface/40 backdrop-blur-md py-3 overflow-hidden">
          <div ref={marqueeRef} className="animate-marquee-left items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
                <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-ink-secondary">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
