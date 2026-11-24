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
import { SplitWordsReveal } from "./KineticText";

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
    <section id="skill" className="py-24 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 space-y-12">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ice">
              02 // TECHNICAL ARSENAL
            </span>
            <SplitWordsReveal
              text="Modern frameworks, scalable backends & AI integrations."
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink leading-[1.1]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full ice-card">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    active
                      ? "bg-ice text-[#06090E] font-semibold"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Frosted-Ice Capability Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => {
            const Icon = getIconForSkill(skill.name);
            return (
              <motion.div
                key={skill.id || skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl ice-card p-5 flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-surface-elevated border border-hairline group-hover:border-strong flex items-center justify-center text-xl text-ice transition-colors">
                    <Icon />
                  </div>
                  <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-surface-elevated text-ink-muted border border-hairline">
                    {skill.category || "stack"}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-ink group-hover:text-ice transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {skill.description || "Production full-stack architecture"}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
