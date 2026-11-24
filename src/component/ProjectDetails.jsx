"use client";

import { motion, useInView } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Sparkles, CheckCircle2 } from "lucide-react";
import { useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { usePortfolio } from "../context/PortfolioContext";

const ProjectDetails = () => {
  const { id } = useParams();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, threshold: 0.1 });

  const { portfolioData } = usePortfolio();
  const allProjects = portfolioData?.projects || [];
  const project = allProjects.find((p) => String(p.id) === String(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#070a13] text-white">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Project Not Found
          </h2>
          <Link href="/">
            <button className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-full text-sm">
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      className="py-24 bg-[#070a13] min-h-screen relative overflow-hidden text-white"
    >
      {/* Background Soft Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full bg-indigo-600/5 blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] rounded-full bg-purple-600/5 blur-[160px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10 max-w-5xl">
        
        {/* Navigation & Header */}
        <div className="mb-14 space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/#project">
              <motion.button
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-indigo-400 text-gray-300 hover:text-white text-xs font-semibold transition-all duration-300"
                whileHover={{ x: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowLeft className="w-4 h-4 text-indigo-400" />
                <span>Back to Projects</span>
              </motion.button>
            </Link>

            <span className="px-3.5 py-1 rounded-full text-xs font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 uppercase tracking-wide">
              {project.category || "Case Study"}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {project.title}
            </h1>
            <p className="text-gray-300 text-base max-w-2xl leading-relaxed">
              {project.bifDescription || project.description}
            </p>
          </motion.div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Left Column: Showcase & Description (8 cols) */}
          <motion.div
            className="lg:col-span-8 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            {/* Main Showcase Image */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-black/80 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full object-cover aspect-[16/10]"
              />
            </div>

            {/* Screenshots Gallery */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Screenshots</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.screenshots.map((screenshot, index) => (
                    <div
                      key={index}
                      className="rounded-2xl overflow-hidden border border-white/10 hover:border-indigo-400 transition-colors duration-300 aspect-[16/10]"
                    >
                      <img
                        src={screenshot || "/placeholder.svg"}
                        alt={`${project.title} screenshot ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Overview */}
            <div className="p-7 rounded-3xl bg-[#0b101e]/80 border border-white/10 backdrop-blur-2xl space-y-3 shadow-md">
              <h3 className="text-lg font-bold text-white">
                Project Overview
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                {project.description}
              </p>
            </div>

            {/* Features List */}
            {project.features && project.features.length > 0 && (
              <div className="p-7 rounded-3xl bg-[#0b101e]/80 border border-white/10 backdrop-blur-2xl space-y-4 shadow-md">
                <h3 className="text-lg font-bold text-white">
                  Key Features
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-300">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>

          {/* Right Column: Technologies & Launch (4 cols) */}
          <motion.div
            className="lg:col-span-4 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Tech Stack */}
            <div className="p-6 rounded-3xl bg-[#0b101e]/80 border border-white/10 backdrop-blur-2xl space-y-4 shadow-lg">
              <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {(project.technology || []).map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white/[0.04] border border-white/10 text-gray-300 rounded-full text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Launch Links */}
            <div className="p-6 rounded-3xl bg-[#0b101e]/80 border border-white/10 backdrop-blur-2xl space-y-3.5 shadow-lg">
              <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider">
                Project Links
              </h3>

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-95 shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all flex items-center justify-center gap-2"
                >
                  <span>Open Live Project</span>
                  <ExternalLink className="w-4 h-4 text-white" />
                </a>
              )}

              {project.clientRepo && (
                <a
                  href={project.clientRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-medium text-gray-300 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-indigo-400 transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-indigo-400" />
                    <span>Client Code</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
                </a>
              )}

              {project.serverRepo && (
                <a
                  href={project.serverRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-medium text-gray-300 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-purple-400 transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-purple-400" />
                    <span>Backend Code</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
                </a>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
