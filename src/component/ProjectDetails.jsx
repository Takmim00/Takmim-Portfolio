"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, CheckCircle2 } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function ProjectDetails() {
  const { id } = useParams();
  const { portfolioData } = usePortfolio();
  const allProjects = portfolioData?.projects || [];
  const project = allProjects.find((p) => String(p.id) === String(id));

  if (!project) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4 p-8 rounded-3xl ice-card max-w-md">
          <p className="font-mono text-xs text-ice">404 // NOT FOUND</p>
          <h2 className="font-display text-2xl font-bold text-ink">
            Project Not Found
          </h2>
          <Link
            href="/#project"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ice text-[#06090E] text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="py-16 sm:py-24 min-h-screen text-ink relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-6 pb-8 border-b border-hairline">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#project"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full ice-card text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-ice" />
              <span>Back to Projects</span>
            </Link>

            <span className="px-3.5 py-1 rounded-full ice-card font-mono text-xs text-ice uppercase">
              {project.category || "Case Study"}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-3"
          >
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">
              {project.bifDescription || project.description}
            </p>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-3xl overflow-hidden ice-card">
              <div className="relative aspect-[16/10] w-full bg-surface-elevated">
                <Image
                  src={project.image || "/assets/coding.jpg"}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {project.screenshots && project.screenshots.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.screenshots.map((shot, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-2xl overflow-hidden ice-card aspect-[16/10]"
                  >
                    <Image
                      src={shot}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="p-6 sm:p-8 rounded-3xl ice-card space-y-3">
              <span className="font-mono text-xs text-ice uppercase">
                01 // ARCHITECTURE OVERVIEW
              </span>
              <h2 className="font-display text-xl font-bold text-ink">
                About the Project
              </h2>
              <p className="text-ink-secondary leading-relaxed text-sm sm:text-base">
                {project.description}
              </p>
            </div>

            {project.features && project.features.length > 0 && (
              <div className="p-6 sm:p-8 rounded-3xl ice-card space-y-4">
                <span className="font-mono text-xs text-mint uppercase">
                  02 // KEY DELIVERABLES
                </span>
                <h2 className="font-display text-xl font-bold text-ink">
                  Core Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-ink-secondary">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-mint flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl ice-card space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                TECH STACK
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(project.technology || []).map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-surface-elevated border border-hairline text-ink-secondary rounded-full text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl ice-card space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                DEPLOYMENT &amp; SOURCE
              </h3>

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-full font-semibold text-xs sm:text-sm bg-ice text-[#06090E] shadow-ice flex items-center justify-center gap-2"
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
                    <Github className="w-4 h-4 text-ice" />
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
          </aside>
        </div>
      </div>
    </section>
  );
}
