"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, Compass, Layers, CheckCircle2, User, Laptop } from "lucide-react";
import { useRef } from "react";
import { usePortfolio } from "../context/PortfolioContext";

export default function AboutMe() {
  const { portfolioData } = usePortfolio();
  const about = portfolioData.about || {};

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  // Scroll scrub: Cards travel from offsets and dock into place with the scroll!
  const leftX = useTransform(scrollYProgress, [0, 1], [-80, 0]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 0.6, 1]);

  const rightX = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const rightOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 0.6, 1]);

  const highlights = [
    {
      icon: Code2,
      title: "Frontend Engineering",
      desc: "Creating seamless, modern interfaces with React, Next.js, and Tailwind CSS with fluid animations.",
      accent: "#818cf8",
    },
    {
      icon: Layers,
      title: "Full-Stack Development",
      desc: "Building reliable backends and databases with Node.js, Express, MongoDB, and Firebase integration.",
      accent: "#c084fc",
    },
    {
      icon: Compass,
      title: "UI/UX & Interactive Design",
      desc: "Obsessed with clean aesthetics, intuitive user journeys, responsive layouts, and delightful micro-interactions.",
      accent: "#38bdf8",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10 max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <User className="w-3.5 h-3.5 text-indigo-400" />
            About Me
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Passionate Developer &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400">
              Creative Problem Solver
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-full mx-auto mt-2" />
        </div>

        {/* Bento Grid with Scroll Scrub Docking (Shopify style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Glides from Left and Docks into Place */}
          <motion.div
            style={{ x: leftX, opacity: leftOpacity }}
            className="lg:col-span-5 rounded-3xl bg-[#0b101e]/75 border border-white/10 p-6 backdrop-blur-2xl flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.6)] group hover:border-indigo-400/40 transition-colors duration-300"
          >
            {/* Image Box */}
            <div className="relative rounded-2xl overflow-hidden aspect-[16/11] w-full border border-white/10 mb-6 shadow-xl group-hover:scale-[1.01] transition-transform duration-500">
              <img
                src={about.image || "/assets/coding.jpg"}
                alt="Workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                <span className="px-3 py-1 rounded-full bg-black/70 border border-white/15 backdrop-blur-md flex items-center gap-1.5 font-medium">
                  <Laptop className="w-3.5 h-3.5 text-indigo-400" />
                  Web Developer
                </span>
                <span className="text-gray-300 text-xs">
                  Chittagong, Bangladesh
                </span>
              </div>
            </div>

            {/* Quick Strengths Badges */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-xs font-medium text-gray-200">Clean Code</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span className="text-xs font-medium text-gray-200">100% Responsive</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span className="text-xs font-medium text-gray-200">Modern UX</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span className="text-xs font-medium text-gray-200">Fast Learner</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glides from Right and Docks into Place */}
          <motion.div
            style={{ x: rightX, opacity: rightOpacity }}
            className="lg:col-span-7 flex flex-col justify-between space-y-7 rounded-3xl bg-[#0b101e]/75 border border-white/10 p-7 sm:p-9 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:border-purple-400/40 transition-colors duration-300"
          >
            {/* Story Header & Bio */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                <span>My Philosophy</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                Turning ideas into interactive, functional, and visually compelling web applications.
              </h3>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed font-normal pt-1">
                {about.description ||
                  "I'm a junior web developer passionate about building beautiful and functional websites. I specialize in full-stack development and have experience with HTML, CSS, Tailwind CSS, JavaScript, React JS, Node JS, Express JS, MongoDB, and GitHub. I love solving problems and learning new skills. Currently, I'm eager to collaborate and grow in the web development field."}
              </p>
            </div>

            {/* Core Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-white/10">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-indigo-400/30 transition-all duration-300 space-y-2.5 group"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg"
                      style={{
                        backgroundColor: `${item.accent}15`,
                        color: item.accent,
                        border: `1px solid ${item.accent}35`,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
