"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Check } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { SplitWordsReveal, SlideSwapText } from "./KineticText";

function getCleanHost(url) {
  if (!url) return "live-app";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "live-app";
  }
}

export default function Project() {
  const { portfolioData } = usePortfolio();
  const rawProjects = portfolioData?.projects || [];

  const uniqueProjects = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const item of rawProjects) {
      const key = `${(item.title || "").toLowerCase().trim()}`;
      if (!seen.has(key)) {
        seen.add(key);
        list.push(item);
      }
    }
    return list;
  }, [rawProjects]);

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set(["All"]);
    uniqueProjects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [uniqueProjects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return uniqueProjects;
    return uniqueProjects.filter(
      (p) => (p.category || "").toLowerCase() === activeCategory.toLowerCase()
    );
  }, [uniqueProjects, activeCategory]);

  return (
    <section id="project" className="py-24 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 space-y-12">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ice">
              03 // SELECTED PROJECTS
            </span>
            <SplitWordsReveal
              text="Production platforms engineered for speed, scale & clarity."
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink leading-[1.1]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full ice-card">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    active
                      ? "bg-ice text-[#06090E] font-semibold"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Asymmetric Case Study Cards */}
        <div className="space-y-8">
          {filteredProjects.map((project, index) => {
            const isEven = index % 2 === 1;
            const num = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={project.id || index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl ice-card p-5 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Visual Preview (7 cols) */}
                  <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="rounded-2xl overflow-hidden border border-hairline bg-surface-elevated group">
                      <div className="px-4 py-2.5 border-b border-hairline flex items-center justify-between text-[11px] font-mono text-ink-muted">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-ink-muted/40" />
                          <span className="w-2 h-2 rounded-full bg-ink-muted/40" />
                          <span className="w-2 h-2 rounded-full bg-ice/60" />
                        </div>
                        <span className="truncate">{getCleanHost(project.liveLink)}</span>
                        <span>{project.year || "2025"}</span>
                      </div>

                      <Link
                        href={`/project/${project.id}`}
                        className="block relative aspect-[16/10] w-full overflow-hidden"
                      >
                        <Image
                          src={project.image || "/assets/coding.jpg"}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Details (5 cols) */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-ice font-semibold">
                          {num} // {(project.category || "PROJECT").toUpperCase()}
                        </span>
                        {project.role && (
                          <span className="text-ink-muted">{project.role}</span>
                        )}
                      </div>

                      <Link
                        href={`/project/${project.id}`}
                        className="group inline-flex items-start gap-2"
                      >
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink group-hover:text-ice transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-5 h-5 text-ink-muted group-hover:text-ice group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0 mt-1.5" />
                      </Link>

                      <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {project.bifDescription || project.description}
                      </p>
                    </div>

                    {project.features && project.features.length > 0 && (
                      <ul className="space-y-1.5">
                        {project.features.slice(0, 3).map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary"
                          >
                            <Check className="w-4 h-4 text-mint flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {(project.technology || []).slice(0, 6).map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-surface-elevated border border-hairline text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/project/${project.id}`}
                        className="group px-5 py-2.5 rounded-full text-xs font-semibold bg-ink text-canvas inline-flex items-center gap-1.5"
                      >
                        <SlideSwapText>Case Study</SlideSwapText>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group px-4 py-2.5 rounded-full text-xs font-semibold bg-surface-elevated hover:border-strong border border-hairline text-ink inline-flex items-center gap-1.5 transition-colors"
                        >
                          <SlideSwapText>Live Demo</SlideSwapText>
                          <ExternalLink className="w-3.5 h-3.5 text-ice" />
                        </a>
                      )}

                      {project.clientRepo && (
                        <a
                          href={project.clientRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="w-9 h-9 rounded-full bg-surface-elevated border border-hairline hover:border-strong text-ink-secondary hover:text-ink flex items-center justify-center transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
