"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { IceSpotlightCard, SlideSwapText } from "./KineticText";

function getCleanHost(url) {
  if (!url) return "production-app";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "production-app";
  }
}

export default function ProjectDetails() {
  const { id } = useParams();
  const { portfolioData } = usePortfolio();
  const allProjects = portfolioData?.projects || [];
  const currentIndex = allProjects.findIndex((p) => String(p.id) === String(id));
  const project = currentIndex >= 0 ? allProjects[currentIndex] : null;
  const nextProject =
    allProjects.length > 1 && currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  if (!project) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="text-center space-y-5 p-10 rounded-3xl atelier-card max-w-md">
          <p className="font-mono text-xs tracking-[0.22em] text-gold">
            404 // CASE STUDY NOT FOUND
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Project Not Found
          </h2>
          <Link
            href="/#project"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-lime text-[#08100D] text-xs font-semibold shadow-gold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="py-10 sm:py-16 min-h-screen text-ink relative">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 space-y-12">
        {/* Top Editorial Navigation & Metadata Strip */}
        <div className="space-y-8 pb-8 border-b border-hairline">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#project"
              data-cursor="BACK"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full atelier-card text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-gold group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Selected Work</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full atelier-card font-mono text-[11px] text-gold uppercase tracking-wider">
                {project.category || "Case Study"}
              </span>
              {project.year && (
                <span className="px-3.5 py-1.5 rounded-full atelier-card font-mono text-[11px] text-ink-secondary">
                  {project.year}
                </span>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
          >
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                CASE STUDY // {project.role || "FULL-STACK ARCHITECTURE"}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05] text-ink">
                {project.title}
                <span className="text-gold">.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-secondary max-w-3xl leading-relaxed">
                {project.bifDescription || project.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE"
                  className="group px-6 py-3 rounded-full font-semibold text-xs sm:text-sm bg-lime text-[#08100D] shadow-gold hover:brightness-105 transition-all inline-flex items-center gap-2"
                >
                  <SlideSwapText>Live Application</SlideSwapText>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.clientRepo && (
                <a
                  href={project.clientRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-5 py-3 rounded-full font-semibold text-xs sm:text-sm atelier-card text-ink inline-flex items-center gap-2"
                >
                  <Github className="w-4 h-4 text-gold" />
                  <SlideSwapText>Source Code</SlideSwapText>
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Framed Showcase Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] overflow-hidden atelier-card border-strong/30"
        >
          <div className="px-5 py-3 border-b border-hairline bg-surface-elevated/70 flex items-center justify-between text-[11px] font-mono text-ink-muted">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-lime/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-ink-muted/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-ink-muted/30" />
            </div>
            <span className="truncate max-w-[240px] sm:max-w-md text-ink-secondary">
              {getCleanHost(project.liveLink)}
            </span>
            <span className="text-gold uppercase">
              {project.category || "WEB APP"}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full bg-[#08100D]">
            <Image
              src={project.image || "/assets/coding.jpg"}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1320px"
              className="object-cover object-center"
            />
          </div>
        </motion.div>

        {/* Main 12-Col Asymmetric Case Study Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 8 Cols: Deep Dive & Gallery */}
          <div className="lg:col-span-8 space-y-8">
            <IceSpotlightCard className="p-6 sm:p-9 rounded-3xl space-y-4">
              <span className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
                01 // ARCHITECTURE OVERVIEW
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                About the Project
              </h2>
              <p className="text-ink-secondary leading-relaxed text-sm sm:text-base">
                {project.description}
              </p>
            </IceSpotlightCard>

            {project.features && project.features.length > 0 && (
              <IceSpotlightCard className="p-6 sm:p-9 rounded-3xl space-y-5">
                <span className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
                  02 // KEY DELIVERABLES
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Core Features &amp; Capabilities
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-ink-secondary">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-surface-elevated/55 border border-hairline"
                    >
                      <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </IceSpotlightCard>
            )}

            {project.screenshots && project.screenshots.length > 0 && (
              <div className="space-y-4">
                <span className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
                  03 // VISUAL GALLERY
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.screenshots.map((shot, idx) => (
                    <div
                      key={idx}
                      className="relative rounded-2xl overflow-hidden atelier-card aspect-[16/10] group"
                    >
                      <Image
                        src={shot}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 45vw"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 4 Cols: Sticky Specification Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <IceSpotlightCard className="p-6 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">
                <Layers className="w-3.5 h-3.5" />
                <span>TECH STACK</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(project.technology || []).map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-surface-elevated border border-hairline text-ink-secondary rounded-full text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </IceSpotlightCard>

            <IceSpotlightCard className="p-6 rounded-3xl">
              <div className="flex flex-col gap-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                  DEPLOYMENT &amp; SOURCE
                </h3>

                <div className="flex flex-col gap-3.5">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="w-full py-3.5 px-5 rounded-full font-semibold text-xs sm:text-sm bg-lime text-[#08100D] shadow-gold flex items-center justify-center gap-2 hover:brightness-105 transition-all"
                    >
                      <span>Open Live Application</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {project.clientRepo && (
                    <a
                      href={project.clientRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-full text-xs sm:text-sm font-medium text-ink bg-surface-elevated hover:border-strong border border-hairline transition-colors flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <Github className="w-4 h-4 text-gold" />
                        <span>Client Repository</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-ink-muted" />
                    </a>
                  )}

                  {project.serverRepo && (
                    <a
                      href={project.serverRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-full text-xs sm:text-sm font-medium text-ink bg-surface-elevated hover:border-strong border border-hairline transition-colors flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <Github className="w-4 h-4 text-mint" />
                        <span>Server Repository</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-ink-muted" />
                    </a>
                  )}
                </div>
              </div>
            </IceSpotlightCard>
          </aside>
        </div>

        {/* Next Case Study Navigation Card */}
        {nextProject && (
          <div className="pt-8 border-t border-hairline">
            <Link
              href={`/project/${nextProject.id}`}
              data-cursor="NEXT"
              className="group block rounded-3xl atelier-card p-6 sm:p-8 hover:border-strong transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
                    NEXT CASE STUDY
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink group-hover:text-gold transition-colors">
                    {nextProject.title}
                  </h3>
                </div>
                <span className="w-12 h-12 rounded-full bg-lime text-[#08100D] flex items-center justify-center flex-shrink-0 group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </div>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
