"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { usePortfolio } from "../context/PortfolioContext";
import { SlideSwapText } from "./KineticText";

export default function Footer() {
  const { portfolioData } = usePortfolio();
  const footer = portfolioData?.footer || {};
  const social = portfolioData?.social || {};
  const personal = portfolioData?.personal || {};
  const contact = portfolioData?.contact || {};
  const [wordmarkPos, setWordmarkPos] = useState({ x: 50, y: 50, active: false });

  const handleWordmarkMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setWordmarkPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-hairline bg-forest text-[#F4F2EB] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 pb-10 relative z-10 space-y-12">
        {/* Bambuk-inspired Bold Lime Closing Statement */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-lime/85">
              AVAILABLE FOR NEW PROJECTS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F4F2EB]">
              Let&apos;s build something{" "}
              <span className="font-serif italic font-normal text-lime tracking-normal">
                unforgettable
              </span>{" "}
              together.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email || "takmimm@gmail.com"}`}
              data-cursor="MAIL"
              className="group px-6 py-3 rounded-full text-xs font-semibold bg-lime text-[#08100D] shadow-gold inline-flex items-center gap-2 hover:brightness-105 transition-all"
            >
              <SlideSwapText>Start a Conversation</SlideSwapText>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="px-4 py-3 rounded-full bg-white/5 border border-white/15 text-xs font-mono text-[#F4F2EB]/80 hover:text-lime hover:border-lime/40 inline-flex items-center gap-2 transition-colors"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-lime" />
            </button>
          </div>
        </div>

        {/* Brand + Socials Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-white/5 border border-lime/30 p-2 flex items-center justify-center flex-shrink-0">
              <Image
                src={personal.logo || "/logo.png"}
                alt="MT Logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-0.5">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F4F2EB]">
                {personal.name || "A S M Maghferat Takmim"}
                <span className="text-lime">.</span>
              </span>
              <p className="font-mono text-[10px] text-[#A7B5AE] tracking-wider">
                FULL-STACK WEB, MOBILE &amp; AI DEVELOPER · CHITTAGONG, BD
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[
              { icon: FaLinkedin, href: social.linkedin, label: "LinkedIn" },
              { icon: FaGithub, href: social.github, label: "GitHub" },
              { icon: FaXTwitter, href: social.twitter, label: "X" },
              { icon: FaInstagram, href: social.instagram, label: "Instagram" },
              { icon: FaDiscord, href: social.discord, label: "Discord" },
              { icon: FaFacebook, href: social.facebook, label: "Facebook" },
            ]
              .filter((i) => i.href)
              .map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/15 text-[#A7B5AE] hover:text-lime hover:border-lime/40 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#A7B5AE]">
          <p>
            {footer.copyright ||
              `© ${new Date().getFullYear()} A S M Maghferat Takmim. All rights reserved.`}
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-lime/75">
            CRAFTED WITH NEXT.JS · GSAP · WEBGL
          </p>
        </div>
      </div>

      {/* Giant Interactive Architectural Wordmark (All 6 Letters Fit + Cursor Color Glow) */}
      <div
        onMouseMove={handleWordmarkMove}
        onMouseLeave={() => setWordmarkPos((p) => ({ ...p, active: false }))}
        data-cursor="TAKMIM"
        className="relative select-none w-full overflow-hidden leading-[0.86] pt-2 pb-2 sm:pb-4 px-1"
      >
        {/* Base subtle outline/fill layer */}
        <p className="font-display font-extrabold text-[15vw] tracking-[-0.065em] text-center text-white/[0.045] whitespace-nowrap transition-colors duration-300">
          TAKMIM
        </p>

        {/* Cursor-tracked vibrant Electric Lime -> Mint -> Emerald color reveal layer */}
        <p
          aria-hidden="true"
          style={{
            opacity: wordmarkPos.active ? 1 : 0,
            WebkitMaskImage: `radial-gradient(300px circle at ${wordmarkPos.x}px ${wordmarkPos.y}px, #000 10%, transparent 72%)`,
            maskImage: `radial-gradient(300px circle at ${wordmarkPos.x}px ${wordmarkPos.y}px, #000 10%, transparent 72%)`,
          }}
          className="pointer-events-none absolute inset-x-0 top-2 font-display font-extrabold text-[15vw] tracking-[-0.065em] text-center whitespace-nowrap bg-gradient-to-r from-[#C8FF2E] via-[#5EEAD4] to-[#C8FF2E] bg-clip-text text-transparent transition-opacity duration-300 px-1"
        >
          TAKMIM
        </p>
      </div>
    </footer>
  );
}
