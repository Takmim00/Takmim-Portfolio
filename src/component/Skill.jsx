"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaFigma, FaGithub, FaHtml5, FaNodeJs } from "react-icons/fa";
import { RiReactjsLine, RiTailwindCssFill } from "react-icons/ri";
import {
  SiCss3,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
} from "react-icons/si";
import {
  TbBrandJavascript,
  TbBrandTypescript,
  TbBrain,
  TbDeviceMobileCode,
} from "react-icons/tb";
import { usePortfolio } from "../context/PortfolioContext";
import { IceSpotlightCard } from "./KineticText";

const getIconForSkill = (skillName) => {
  const iconMap = {
    "Next.js": SiNextdotjs,
    React: RiReactjsLine,
    "React Native": TbDeviceMobileCode,
    "TypeScript / JS": TbBrandTypescript,
    JavaScript: TbBrandJavascript,
    "Tailwind CSS": RiTailwindCssFill,
    Tailwind: RiTailwindCssFill,
    HTML5: FaHtml5,
    CSS3: SiCss3,
    "Node.js": FaNodeJs,
    "Express.js": SiExpress,
    Express: SiExpress,
    MongoDB: SiMongodb,
    PostgreSQL: SiPostgresql,
    "AI & LLM Systems": TbBrain,
    "Figma UI/UX": FaFigma,
    Figma: FaFigma,
    "Git & Cloud CI": FaGithub,
    GitHub: FaGithub,
  };
  return iconMap[skillName] || RiReactjsLine;
};

export default function Skill() {
  const { portfolioData } = usePortfolio();
  const skills = portfolioData?.skills || [];
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = useMemo(() => {
    const base = [
      { id: "all", label: "All Stack" },
      { id: "frontend", label: "Frontend" },
      { id: "mobile", label: "Mobile" },
      { id: "backend", label: "Backend" },
      { id: "ai", label: "AI & ML" },
      { id: "tools", label: "UI/UX & Ops" },
    ];
    return base.filter(
      (c) =>
        c.id === "all" ||
        skills.some((s) => (s.category || "").toLowerCase() === c.id)
    );
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === "all") return skills;
    return skills.filter(
      (item) => (item.category || "").toLowerCase() === activeCategory
    );
  }, [skills, activeCategory]);

  return (
    <section id="skill" className="py-14 sm:py-20 relative overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 space-y-12">
        {/* Header & Category Filter */}
        <div className="flex flex-col gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-gold">
              02 // TECHNICAL ARSENAL
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.1]">
              Modern frameworks, backends &amp;{" "}
              <span className="font-serif italic font-normal text-gold tracking-normal whitespace-nowrap">
                AI systems.
              </span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-2xl sm:rounded-full atelier-card self-start overflow-hidden max-w-full">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl sm:rounded-full text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? "text-[#08100D] font-semibold"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillCategoryActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-lime"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Kinetic Tech Ribbon Marquee */}
        {skills.length > 0 && (
          <div className="relative -mx-4 sm:mx-0 overflow-hidden py-2">
            <div className="animate-marquee-right items-center gap-3">
              {[...skills, ...skills].map((skill, idx) => {
                const Icon = getIconForSkill(skill.name);
                return (
                  <div
                    key={`${skill.name}-${idx}`}
                    className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full atelier-card text-xs font-mono text-ink-secondary whitespace-nowrap"
                  >
                    <Icon className="w-3.5 h-3.5 text-gold" />
                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Sculpted Editorial Capability Grid (Compact 3-col Icons on Mobile, Full Cards on Desktop) */}
        <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {filteredSkills.map((skill, index) => {
            const Icon = getIconForSkill(skill.name);
            return (
              <motion.div
                key={skill.id || skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.05 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <IceSpotlightCard className="rounded-2xl p-3 sm:p-5 h-full flex flex-col justify-center sm:justify-between">
                  <div
                    title={skill.name}
                    className="flex flex-col items-center sm:items-stretch text-center sm:text-left gap-2 sm:gap-4"
                  >
                    <div className="flex items-center justify-center sm:justify-between w-full">
                      <div className="w-11 h-11 rounded-xl bg-surface-elevated border border-hairline group-hover:border-strong group-hover:bg-lime group-hover:text-[#08100D] flex items-center justify-center text-xl text-gold transition-all duration-300">
                        <Icon aria-label={skill.name} />
                      </div>
                      <span className="hidden sm:inline-block font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-surface-elevated text-ink-muted border border-hairline">
                        {skill.category || "stack"}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-[11px] sm:text-base font-bold text-ink group-hover:text-gold transition-colors leading-tight">
                        {skill.name}
                      </h3>
                      <p className="hidden sm:block text-xs text-ink-secondary leading-relaxed">
                        {skill.description ||
                          "Production full-stack architecture"}
                      </p>
                    </div>
                  </div>
                </IceSpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
