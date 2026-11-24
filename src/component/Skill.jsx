"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaFigma, FaGithub, FaHtml5, FaNodeJs } from "react-icons/fa";
import {
  RiFirebaseFill,
  RiReactjsLine,
  RiTailwindCssFill,
} from "react-icons/ri";
import { SiCss3, SiExpress, SiMongodb, SiNextdotjs } from "react-icons/si";
import { TbBrandJavascript } from "react-icons/tb";
import { Sparkles, Cpu } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const getIconForSkill = (skillName) => {
  const iconMap = {
    HTML5: FaHtml5,
    CSS3: SiCss3,
    JavaScript: TbBrandJavascript,
    React: RiReactjsLine,
    "Next.js": SiNextdotjs,
    Tailwind: RiTailwindCssFill,
    "Node.js": FaNodeJs,
    Express: SiExpress,
    MongoDB: SiMongodb,
    Firebase: RiFirebaseFill,
    GitHub: FaGithub,
    Figma: FaFigma,
  };
  return iconMap[skillName] || RiReactjsLine;
};

// Circular 3D Tilt Skill Card (User's specific request for unique circular 3D styling)
function CircularTiltSkillCard({ skill, index }) {
  const Icon = getIconForSkill(skill.name);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-(y / rect.height) * 16);
    setRotateY((x / rect.width) * 16);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const colors = [
    { bg: "from-indigo-500/20 to-purple-500/20", border: "#818cf8", glow: "#6366f1" },
    { bg: "from-purple-500/20 to-pink-500/20", border: "#c084fc", glow: "#a855f7" },
    { bg: "from-cyan-500/20 to-blue-500/20", border: "#38bdf8", glow: "#06b6d4" },
    { bg: "from-emerald-500/20 to-teal-500/20", border: "#34d399", glow: "#10b981" },
  ];
  const colorScheme = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="group relative rounded-3xl bg-[#0b101e]/80 border border-white/10 p-6 backdrop-blur-2xl hover:border-indigo-400/50 transition-colors duration-300 flex flex-col items-center text-center justify-between shadow-[0_15px_35px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      {/* Background Soft Aura Spotlight */}
      <div
        className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none blur-xl"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${colorScheme.glow}30, transparent 70%)`,
        }}
      />

      <div className="relative z-10 w-full flex flex-col items-center space-y-4">
        {/* Top: Circular 3D Floating Disc with Icon */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          {/* Outer Pulsing Circular Ring */}
          <div
            className="absolute inset-0 rounded-full border border-white/10 group-hover:border-indigo-400/50 group-hover:scale-110 transition-all duration-500 animate-spin-slow pointer-events-none"
            style={{ borderStyle: "dashed" }}
          />

          {/* Inner Glowing Circular Disc */}
          <div
            className={`w-16 h-16 rounded-full bg-gradient-to-tr ${colorScheme.bg} border-2 border-white/15 flex items-center justify-center text-2xl group-hover:scale-110 shadow-[0_10px_25px_rgba(0,0,0,0.5)] transition-all duration-300`}
            style={{ color: colorScheme.border }}
          >
            <Icon />
          </div>

          {/* Small Circular Level Pill */}
          <span className="absolute -bottom-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0b101e] border border-white/20 text-indigo-300 shadow-md">
            {skill.level || 100}%
          </span>
        </div>

        {/* Skill Name & Description */}
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
            {skill.name}
          </h3>
          <p className="text-xs text-gray-400 line-clamp-2 px-1">
            {skill.description || "Core engineering stack"}
          </p>
        </div>

        {/* Category Pill */}
        <div className="pt-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider bg-white/[0.04] border border-white/10 text-gray-300">
            {skill.category || "Skill"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skill() {
  const { portfolioData } = usePortfolio();
  const skills = portfolioData.skills || [];
  const [activeCategory, setActiveCategory] = useState("all");

  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, threshold: 0.1 });

  const categories = ["all", "frontend", "backend", "tools"];

  const filteredSkills = skills.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category?.toLowerCase() === activeCategory.toLowerCase();
  });

  return (
    <section
      id="skill"
      ref={containerRef}
      className="py-28 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10 max-w-6xl">
        
        {/* Section Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14 space-y-3"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            Skills & Arsenal
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            My Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400">Toolbox</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-full mx-auto mt-2" />
          <p className="text-gray-300 text-sm md:text-base pt-2">
            The core technologies and frameworks I use to bring ideas to life
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-2 rounded-full text-xs sm:text-sm font-semibold capitalize tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.4)] font-bold scale-105"
                    : "text-gray-400 bg-white/[0.03] border border-white/10 hover:border-indigo-400/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid with Circular 3D Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {filteredSkills.map((skill, index) => (
            <CircularTiltSkillCard key={skill.id || skill.name} skill={skill} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
