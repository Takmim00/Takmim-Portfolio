"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function ProjectCard({ project }) {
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="group relative rounded-3xl bg-[#0b101e]/75 border border-white/10 overflow-hidden backdrop-blur-2xl hover:border-indigo-400/50 transition-colors duration-500 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
    >
      {/* Background Soft Glow */}
      <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none blur-xl bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-cyan-500/15" />

      {/* Image Showcase */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/80 border-b border-white/10">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />

        {/* Category Pill */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/80 border border-indigo-400/30 text-indigo-300 backdrop-blur-md shadow-md">
            {project.category || "Project"}
          </span>
        </div>

        {/* Circular Action Buttons (Live Demo & Github) */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              className="w-9 h-9 rounded-full bg-black/80 border border-white/20 text-white hover:text-indigo-300 hover:border-indigo-400 flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-md hover:scale-110"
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
              className="w-9 h-9 rounded-full bg-black/80 border border-white/20 text-white hover:text-purple-300 hover:border-purple-400 flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-md hover:scale-110"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2">
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-2 group/title"
          >
            <h3 className="text-xl font-bold text-white group-hover/title:text-indigo-300 transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-indigo-400 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-transform" />
          </Link>
          <p className="text-gray-300 text-sm line-clamp-2 leading-relaxed">
            {project.bifDescription || project.description}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technology?.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.04] border border-white/10 text-gray-300"
            >
              {tech}
            </span>
          ))}
          {project.technology?.length > 4 && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              +{project.technology.length - 4}
            </span>
          )}
        </div>

        {/* View Details Button */}
        <div className="pt-2 border-t border-white/10">
          <Link
            href={`/project/${project.id}`}
            className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center text-gray-200 bg-white/[0.04] hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white border border-white/10 hover:border-transparent transition-all duration-300 flex items-center justify-center gap-1.5"
          >
            <span>View Full Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
