"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="group rounded-3xl ice-card overflow-hidden flex flex-col justify-between"
    >
      <Link
        href={`/project/${project.id}`}
        className="relative aspect-[16/9] w-full overflow-hidden bg-surface-elevated border-b border-hairline block"
      >
        <Image
          src={project.image || "/assets/coding.jpg"}
          alt={project.title}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#06090E]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-sky-300">
          {num} // {project.category || "Project"}
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2">
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-1.5 group/title"
          >
            <h3 className="font-display text-xl font-bold text-ink group-hover/title:text-ice transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover/title:text-ice transition-colors" />
          </Link>
          <p className="text-sm text-ink-secondary line-clamp-2 leading-relaxed">
            {project.bifDescription || project.description}
          </p>
        </div>

        <div className="pt-3 border-t border-hairline flex items-center justify-between">
          <Link
            href={`/project/${project.id}`}
            className="text-xs font-semibold text-ink hover:text-ice inline-flex items-center gap-1 transition-colors"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center gap-2">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Demo"
                className="w-8 h-8 rounded-full bg-surface-elevated border border-hairline text-ink-secondary hover:text-ice flex items-center justify-center transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.clientRepo && (
              <a
                href={project.clientRepo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-full bg-surface-elevated border border-hairline text-ink-secondary hover:text-ice flex items-center justify-center transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
