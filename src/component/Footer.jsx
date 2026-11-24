"use client";

import { usePortfolio } from "../context/PortfolioContext";
import { FaDiscord, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const { portfolioData } = usePortfolio();
  const footer = portfolioData?.footer || {};
  const social = portfolioData?.social || {};

  return (
    <footer className="relative py-12 px-4 sm:px-6 md:px-8 border-t border-white/10 bg-[#070a13]/90 backdrop-blur-2xl text-center">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex flex-col md:items-start items-center space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-base tracking-wide text-white">
              Takmim
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs text-gray-400">
              Frontend Developer
            </span>
          </div>
          <p className="text-xs text-gray-500">
            Chittagong, Bangladesh
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          {[
            { icon: FaLinkedin, href: social.linkedin, label: "LinkedIn" },
            { icon: FaGithub, href: social.github, label: "GitHub" },
            { icon: FaXTwitter, href: social.twitter, label: "X" },
            { icon: FaInstagram, href: social.instagram, label: "Instagram" },
            { icon: FaDiscord, href: social.discord, label: "Discord" },
            { icon: FaFacebook, href: social.facebook, label: "Facebook" },
          ].filter(i => i.href).map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 hover:border-indigo-400 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110"
              aria-label={label}
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:items-end items-center space-y-1 text-xs text-gray-400">
          <p>
            {footer.copyright || `© ${new Date().getFullYear()} A S M Maghferat Takmim. All rights reserved.`}
          </p>
          <p className="text-[11px] text-gray-500">
            Crafted with React, Next.js & Three.js
          </p>
        </div>

      </div>
    </footer>
  );
}
