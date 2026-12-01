"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·+";

/**
 * SplitWordsReveal
 * Masked baseline word-by-word kinetic entrance with architectural easing.
 */
export function SplitWordsReveal({
  text = "",
  className = "",
  wordClassName = "",
  delay = 0,
  as: Tag = "h2",
}) {
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
        >
          <motion.span
            initial={{ y: "112%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.62,
              delay: delay + idx * 0.038,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block ${wordClassName}`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * GlyphScrambleText
 * Smoothly decodes/morphs between role titles using crisp geometric glyphs.
 */
export function GlyphScrambleText({
  phrases = ["Full-Stack Developer"],
  intervalMs = 3200,
  className = "",
}) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(phrases[0] || "Full-Stack Developer");

  useEffect(() => {
    const cycle = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);
    return () => clearInterval(cycle);
  }, [phrases.length, intervalMs]);

  useEffect(() => {
    const target = phrases[index] || "";
    let frame = 0;
    const totalFrames = 18;

    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * target.length);

      const next = target
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < resolvedCount) return ch;
          return GLYPHS[(i + frame * 3) % GLYPHS.length];
        })
        .join("");

      setDisplay(next);

      if (frame >= totalFrames) {
        setDisplay(target);
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [index, phrases]);

  return <span className={className}>{display}</span>;
}

/**
 * ScrollLitParagraph
 * Scroll-scrubbed word illumination.
 */
function LitWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.64, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function ScrollLitParagraph({ text = "", className = "" }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.88", "end 0.52"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <LitWord
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

/**
 * SlideSwapText
 * Clean dual-layer vertical text swap on parent group hover.
 */
export function SlideSwapText({ children, className = "" }) {
  return (
    <span className={`relative inline-flex overflow-hidden leading-tight ${className}`}>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

/**
 * IceSpotlightCard
 * Senior UI/UX frosted card with cursor-tracked radial ice sheen.
 */
export function IceSpotlightCard({ children, className = "" }) {
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, opacity: 0 }))}
      className={`ice-card overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(200, 255, 46, 0.13), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
