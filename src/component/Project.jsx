"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, FolderGit2, Sparkles, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePortfolio } from "../context/PortfolioContext";

// Individual 3D Interactive Project Card in the Horizontal Stream
function HorizontalProjectCard({ project, index, total }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-(y / rect.height) * 12);
    setRotateY((x / rect.width) * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const colors = [
    "from-indigo-500/20 via-purple-500/10 to-transparent",
    "from-purple-500/20 via-pink-500/10 to-transparent",
    "from-cyan-500/20 via-blue-500/10 to-transparent",
    "from-emerald-500/20 via-teal-500/10 to-transparent",
  ];
  const auraColor = colors[index % colors.length];

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="flex-shrink-0 w-[85vw] sm:w-[540px] md:w-[620px] rounded-3xl bg-[#0b101e]/85 border border-white/10 overflow-hidden backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] group hover:border-indigo-400/50 transition-colors duration-500 flex flex-col justify-between"
    >
      {/* Background Soft Aura */}
      <div className={`absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none blur-xl bg-gradient-to-br ${auraColor}`} />

      {/* Project Image Preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/90 border-b border-white/10">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />

        {/* Top Header Over Image */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/80 border border-indigo-400/40 text-indigo-300 backdrop-blur-md shadow-md">
            {index + 1} / {total}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase bg-black/75 border border-white/20 text-gray-200 backdrop-blur-md">
            {project.category || "Project"}
          </span>
        </div>

        {/* Action Buttons (Live Demo & Github) */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              className="w-10 h-10 rounded-full bg-black/80 border border-white/20 text-white hover:text-indigo-300 hover:border-indigo-400 flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-md hover:scale-110"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.clientRepo && (
            <a
              href={project.clientRepo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Client Repository"
              className="w-10 h-10 rounded-full bg-black/80 border border-white/20 text-white hover:text-purple-300 hover:border-purple-400 flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-md hover:scale-110"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Card Information */}
      <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-2 group/title"
          >
            <h3 className="text-2xl font-bold text-white group-hover/title:text-indigo-300 transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="w-5 h-5 text-indigo-400 group-hover/title:translate-x-1 group-hover/title:-translate-y-1 transition-transform" />
          </Link>
          <p className="text-gray-300 text-sm sm:text-base line-clamp-2 leading-relaxed">
            {project.bifDescription || project.description}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.technology?.slice(0, 5).map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-gray-300"
            >
              {tech}
            </span>
          ))}
          {project.technology?.length > 5 && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              +{project.technology.length - 5}
            </span>
          )}
        </div>

        {/* Details Link */}
        <div className="pt-3 border-t border-white/10">
          <Link
            href={`/project/${project.id}`}
            className="w-full py-3 px-5 rounded-2xl text-xs sm:text-sm font-semibold text-center text-white bg-gradient-to-r from-indigo-500/30 to-purple-500/30 hover:from-indigo-500 hover:to-purple-600 border border-indigo-500/30 hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Explore Case Study</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Project() {
  const { portfolioData } = usePortfolio();
  const rawProjects = portfolioData.projects || [];
  
  // Deduplicate projects by ID to show clean distinct works
  const uniqueProjects = Array.from(
    new Map(rawProjects.map((item) => [item.id, item])).values()
  );

  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Shopify Editions / Awwwards signature horizontal scroll transformation
  // As user scrolls vertically through this pinned section, track glides smoothly horizontally!
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section id="project" ref={targetRef} className="relative h-[320vh]">
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        
        {/* Section Header */}
        <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-6xl mb-6 relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <FolderGit2 className="w-3.5 h-3.5 text-indigo-400" />
              Interactive Showcase
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400">Works</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-400 bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Scroll vertically to glide through projects</span>
          </div>
        </div>

        {/* Horizontal Sliding Track (Shopify Editions Award-Winning Scrollytelling Pattern) */}
        <div className="relative w-full">
          <motion.div
            style={{ x }}
            className="flex gap-6 sm:gap-8 px-4 sm:px-8 md:px-16"
          >
            {uniqueProjects.map((project, index) => (
              <HorizontalProjectCard
                key={project.id}
                project={project}
                index={index}
                total={uniqueProjects.length}
              />
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
