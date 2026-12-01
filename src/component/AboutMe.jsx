"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Layers, MapPin, Smartphone } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { ScrollLitParagraph, IceSpotlightCard } from "./KineticText";

gsap.registerPlugin(ScrollTrigger);

const DOMAIN_PILLARS = [
  {
    num: "01",
    icon: Smartphone,
    tag: "CLIENT & MOBILE",
    title: "Web & Mobile Applications",
    desc: "Fast, responsive user experiences across Next.js, React, and cross-platform mobile apps crafted with clean UI/UX.",
  },
  {
    num: "02",
    icon: Layers,
    tag: "SYSTEMS & DATA",
    title: "Scalable Backend Architecture",
    desc: "Secure APIs, authentication pipelines, real-time services, and resilient MongoDB & PostgreSQL data models.",
  },
  {
    num: "03",
    icon: Cpu,
    tag: "INTELLIGENCE",
    title: "AI, Chatbots & Automation",
    desc: "Production LLM integrations, custom AI assistants, workflow automation, and ML-driven product capabilities.",
  },
];

export default function AboutMe() {
  const { portfolioData } = usePortfolio();
  const about = portfolioData?.about || {};
  const personal = portfolioData?.personal || {};

  const sectionRef = useRef(null);
  const imageParallaxRef = useRef(null);
  const pillarsRef = useRef(null);

  const narrative =
    about.description ||
    "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications. I specialize in building full-stack web and mobile solutions using modern frameworks and scalable backend technologies, combined with AI integrations, chatbots, automation, and machine learning models. I create fast, secure, and user-friendly mobile apps, AI-powered systems, and custom business websites that deliver clean UI/UX, strong architecture and reliable performance. My goal is to turn your ideas into powerful digital products.";

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imageParallaxRef.current) {
        gsap.fromTo(
          imageParallaxRef.current,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: imageParallaxRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      if (pillarsRef.current) {
        const cards = pillarsRef.current.querySelectorAll("[data-pillar]");
        gsap.fromTo(
          cards,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-14 sm:py-20 relative">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 space-y-14">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-gold">
              01 // ABOUT &amp; CRAFT
            </span>
          </div>
          <div className="lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] text-ink leading-[1.1]"
            >
              Turning ambitious ideas into{" "}
              <span className="font-serif italic font-normal text-gold tracking-normal whitespace-nowrap">
                living, scalable
              </span>{" "}
              digital products.
            </motion.h2>
          </div>
        </div>

        {/* Top 12-Col Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Narrative Card (7 cols) */}
          <IceSpotlightCard className="lg:col-span-7 rounded-3xl p-6 sm:p-10">
            <div className="h-full flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                  OVERVIEW
                </span>
                <ScrollLitParagraph
                  text={narrative}
                  className="font-grotesk text-lg sm:text-xl md:text-[1.28rem] font-medium text-ink leading-[1.65]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-hairline">
                <div>
                  <p className="font-display text-xl font-bold text-gold">
                    {personal.experience || "4+ Yrs"}
                  </p>
                  <p className="text-[10px] font-mono text-ink-muted tracking-wider mt-0.5">
                    EXPERIENCE
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-ink">
                    Full-Stack
                  </p>
                  <p className="text-[10px] font-mono text-ink-muted tracking-wider mt-0.5">
                    WEB &amp; MOBILE
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-ink">
                    AI-Powered
                  </p>
                  <p className="text-[10px] font-mono text-ink-muted tracking-wider mt-0.5">
                    BOTS &amp; ML
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-mint">
                    Clean UX
                  </p>
                  <p className="text-[10px] font-mono text-ink-muted tracking-wider mt-0.5">
                    FAST &amp; SECURE
                  </p>
                </div>
              </div>
            </div>
          </IceSpotlightCard>

          {/* Parallax Studio Visual Card (5 cols) */}
          <IceSpotlightCard className="lg:col-span-5 rounded-3xl p-5 sm:p-6">
            <div className="h-full flex flex-col justify-between space-y-5">
              <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted px-1">
                <span>STUDIO // CRAFT</span>
                <span className="inline-flex items-center gap-1 text-gold">
                  <MapPin className="w-3 h-3" />
                  Chittagong, BD
                </span>
              </div>

              <div className="relative aspect-[4/3.2] w-full rounded-2xl overflow-hidden border border-hairline bg-[#08100D]">
                <div
                  ref={imageParallaxRef}
                  className="absolute inset-0 will-change-transform"
                >
                  <Image
                    src={
                      about.image && about.image !== "/assets/coding.jpg"
                        ? about.image
                        : "/assets/studio-craft.jpg"
                    }
                    alt="Engineering Workspace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center opacity-90"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#08100D] via-[#08100D]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                      DESIGN → ARCHITECTURE → SHIP
                    </p>
                    <p className="font-display text-base font-bold text-[#F4F2EB] mt-0.5">
                      {personal.name || "A S M Maghferat Takmim"}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#08100D]/80 border border-lime/35 p-1.5 flex-shrink-0">
                    <Image
                      src={personal.logo || "/logo.png"}
                      alt="MT"
                      width={28}
                      height={28}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl bg-surface-elevated/60 border border-hairline p-3.5">
                  <p className="font-mono text-[10px] text-ink-muted uppercase">
                    APPROACH
                  </p>
                  <p className="text-xs font-semibold text-ink mt-1">
                    UI/UX First Engineering
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-elevated/60 border border-hairline p-3.5">
                  <p className="font-mono text-[10px] text-ink-muted uppercase">
                    STATUS
                  </p>
                  <p className="text-xs font-semibold text-mint mt-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                    Open for Projects
                  </p>
                </div>
              </div>
            </div>
          </IceSpotlightCard>
        </div>

        {/* Bottom 3 Architectural Domain Pillars */}
        <div
          ref={pillarsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {DOMAIN_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} data-pillar className="h-full">
                <IceSpotlightCard className="rounded-3xl p-6 sm:p-7 h-full group">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-gold-soft border border-strong/40 flex items-center justify-center text-gold group-hover:bg-lime group-hover:text-[#08100D] transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-ink-muted">
                        {pillar.num} // {pillar.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </IceSpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
