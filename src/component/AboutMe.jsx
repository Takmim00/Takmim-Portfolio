"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cpu, Layers, Smartphone } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { SplitWordsReveal, ScrollLitParagraph } from "./KineticText";

const DOMAIN_PILLARS = [
  {
    icon: Smartphone,
    title: "Web & Mobile Applications",
    desc: "Fast, responsive interfaces across Next.js, React, and cross-platform mobile apps engineered with clean UI/UX.",
  },
  {
    icon: Layers,
    title: "Scalable Full-Stack Backend",
    desc: "Secure REST architectures, real-time APIs, authentication, and resilient databases built for high concurrency.",
  },
  {
    icon: Cpu,
    title: "AI, Chatbots & Automation",
    desc: "Integrating LLMs, conversational agents, workflow automation, and ML models into real business products.",
  },
];

export default function AboutMe() {
  const { portfolioData } = usePortfolio();
  const about = portfolioData?.about || {};
  const personal = portfolioData?.personal || {};

  const narrative =
    about.description ||
    "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications. I specialize in building full-stack web and mobile solutions using modern frameworks and scalable backend technologies, combined with AI integrations, chatbots, automation, and machine learning models. I create fast, secure, and user-friendly mobile apps, AI-powered systems, and custom business websites that deliver clean UI/UX, strong architecture and reliable performance. My goal is to turn your ideas into powerful digital products.";

  return (
    <section id="about" className="py-24 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 space-y-14">
        {/* Section Header with Kinetic Split Text */}
        <div className="space-y-3 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ice">
            01 // ABOUT &amp; ARCHITECTURE
          </span>
          <SplitWordsReveal
            text="Turning complex ideas into scalable, intelligent digital products."
            className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink leading-[1.1]"
          />
        </div>

        {/* 12-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column (5 cols): Workspace Visual & Core Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 rounded-3xl ice-card p-5 sm:p-6 flex flex-col justify-between space-y-6"
          >
            <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-hairline bg-surface-elevated">
              <Image
                src={about.image || "/assets/coding.jpg"}
                alt="Engineering Workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-surface-elevated/60 border border-hairline">
                <p className="font-display text-xl font-bold text-ice">
                  {personal.experience || "4+ Years"}
                </p>
                <p className="text-xs font-mono text-ink-muted mt-1">
                  PRODUCTION TRACK
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-surface-elevated/60 border border-hairline">
                <p className="font-display text-xl font-bold text-ink">
                  Web + Mobile
                </p>
                <p className="text-xs font-mono text-ink-muted mt-1">
                  CROSS-PLATFORM
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-surface-elevated/60 border border-hairline">
                <p className="font-display text-xl font-bold text-ink">
                  AI Systems
                </p>
                <p className="text-xs font-mono text-ink-muted mt-1">
                  BOTS &amp; ML MODELS
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-surface-elevated/60 border border-hairline">
                <p className="font-display text-xl font-bold text-mint">
                  Clean UI/UX
                </p>
                <p className="text-xs font-mono text-ink-muted mt-1">
                  HUMAN-CENTERED
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column (7 cols): Scroll-Illuminated Kinetic Bio + 3 Pillars */}
          <div className="lg:col-span-7 rounded-3xl ice-card p-6 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                ENGINEERING STATEMENT
              </span>
              <ScrollLitParagraph
                text={narrative}
                className="font-display text-lg sm:text-xl md:text-[1.32rem] font-medium text-ink leading-[1.55]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-hairline">
              {DOMAIN_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-surface-elevated/50 border border-hairline hover:border-strong transition-colors space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-ice-soft border border-hairline flex items-center justify-center text-ice">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
