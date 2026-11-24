"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin, Terminal } from "lucide-react";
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

export default function Banner() {
  const { portfolioData } = usePortfolio();
  const personal = portfolioData?.personal || {};
  const social = portfolioData?.social || {};

  const titles =
    personal.titles && personal.titles.length > 0
      ? personal.titles
      : [
          "Full-Stack Developer",
          "Web & Mobile App Architect",
          "AI & Automation Engineer",
          "Clean UI/UX Builder",
        ];

  const socialLinks = [
    { icon: FaLinkedin, href: social.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: social.github, label: "GitHub" },
    { icon: FaXTwitter, href: social.twitter, label: "X" },
    { icon: FaInstagram, href: social.instagram, label: "Instagram" },
    { icon: FaDiscord, href: social.discord, label: "Discord" },
    { icon: FaFacebook, href: social.facebook, label: "Facebook" },
  ].filter((item) => item.href);

  // Subtle Cursor-Driven 3D Tilt on Portrait Frame
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  // Cursor-tracked specular ice spotlight on Headline
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 10 });
  };

  const handleHeadlineMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const fullName = personal.name || "A S M Maghferat Takmim";
  const nameWords = fullName.split(" ");

  return (
    <section className="relative min-h-[94vh] pt-32 sm:pt-36 pb-20 flex items-center overflow-hidden">
      {/* Subtle Architectural Ice Grid Mask */}
      <div aria-hidden="true" className="absolute inset-0 ice-grid-mask pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column (7 cols): Kinetic Typography & Core Narrative */}
          <div className="lg:col-span-7 space-y-7">
            {/* Status Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full ice-card text-xs font-mono text-ink-secondary"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-mint" />
              </span>
              <span>{personal.experience || "4+ Years"} Experience · Available for Projects</span>
            </motion.div>

            {/* Kinetic Display Headline with Masked Stagger & Cursor Ice Sheen */}
            <div
              onMouseMove={handleHeadlineMove}
              className="space-y-3 select-none sm:select-auto"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ice">
                FULL-STACK WEB · MOBILE · AI ARCHITECT
              </p>

              <h1
                style={{
                  backgroundImage: `radial-gradient(circle 260px at ${spot.x}% ${spot.y}%, var(--ice-bright) 0%, var(--text-primary) 72%)`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
                className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.04] text-transparent"
              >
                {nameWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-block overflow-hidden mr-[0.24em] last:mr-0 align-bottom pb-1"
                  >
                    <motion.span
                      initial={{ y: "115%", rotateX: -20, opacity: 0 }}
                      animate={{ y: "0%", rotateX: 0, opacity: 1 }}
                      transition={{
                        duration: 0.72,
                        delay: 0.08 + idx * 0.07,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              {/* Algorithmic Glyph Scramble Role Line */}
              <div className="flex items-center gap-2.5 pt-1 text-lg sm:text-2xl font-display font-medium text-ink-secondary">
                <Terminal className="w-5 h-5 text-ice flex-shrink-0" />
                <GlyphScrambleText
                  phrases={titles}
                  className="font-mono text-base sm:text-xl text-ice font-semibold tracking-tight"
                />
              </div>
            </div>

            {/* Crisp Professional Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base md:text-lg text-ink-secondary max-w-xl leading-relaxed"
            >
              {personal.bio ||
                "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications that deliver clean UI/UX, strong architecture, and reliable performance."}
            </motion.p>

            {/* Kinetic Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#project"
                className="group px-6 py-3.5 rounded-full font-semibold text-sm bg-ice text-[#06090E] shadow-ice hover:brightness-105 transition-all inline-flex items-center gap-2"
              >
                <SlideSwapText>Explore Selected Work</SlideSwapText>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {personal.resume && (
                <a
                  href={personal.resume}
                  download="Takmim_Resume.pdf"
                  className="group px-6 py-3.5 rounded-full font-semibold text-sm ice-card text-ink inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-ice" />
                  <SlideSwapText>Download CV</SlideSwapText>
                </a>
              )}
            </motion.div>

            {/* Key Architectural Metrics Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.52 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-hairline max-w-lg"
            >
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {personal.experience || "4+"}
                </p>
                <p className="text-xs font-mono text-ink-muted mt-0.5">
                  EXPERIENCE
                </p>
              </div>
              <div className="border-l border-hairline pl-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Web &amp; App
                </p>
                <p className="text-xs font-mono text-ink-muted mt-0.5">
                  FULL-STACK
                </p>
              </div>
              <div className="border-l border-hairline pl-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-ice">
                  AI-Ready
                </p>
                <p className="text-xs font-mono text-ink-muted mt-0.5">
                  LLM &amp; AUTOMATION
                </p>
              </div>
            </motion.div>

            {/* Clean Social Row */}
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full ice-card text-ink-secondary hover:text-ice flex items-center justify-center transition-all hover:-translate-y-0.5"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Sleek Frosted-Titanium Portrait Monolith */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="relative w-full max-w-[380px] rounded-3xl ice-card p-4 space-y-4"
            >
              {/* Top Specular Frame Bar */}
              <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted px-1">
                <span>ID // TAKMIM.DEV</span>
                <span className="inline-flex items-center gap-1 text-ice">
                  <MapPin className="w-3 h-3" />
                  Chittagong, BD
                </span>
              </div>

              {/* Portrait Frame */}
              <div className="relative aspect-[4/4.5] w-full rounded-2xl overflow-hidden border border-hairline bg-surface-elevated">
                <Image
                  src={personal.profileImage || "/assets/Takmim (2).jpg"}
                  alt={fullName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 380px, 380px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06090E]/75 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3 rounded-xl bg-[#06090E]/75 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-display font-bold text-white">
                      Full-Stack &amp; AI Systems
                    </p>
                    <p className="text-[11px] font-mono text-sky-300">
                      Clean UI/UX · Scalable Code
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 text-[10px] font-mono text-white">
                    {personal.experience || "4+ YRS"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
