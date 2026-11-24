"use client";

import { ArrowUp } from "lucide-react";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { usePortfolio } from "../context/PortfolioContext";

export default function Footer() {
  const { portfolioData } = usePortfolio();
  const footer = portfolioData?.footer || {};
  const social = portfolioData?.social || {};

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-hairline bg-canvas/85 backdrop-blur-xl overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 relative z-10 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
              A S M Maghferat Takmim<span className="text-ice">.</span>
            </span>
            <p className="font-mono text-xs text-ink-muted">
              FULL-STACK WEB, MOBILE &amp; AI DEVELOPER · CHITTAGONG, BD
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="px-4 py-2 rounded-full ice-card text-xs font-mono text-ink-secondary hover:text-ice inline-flex items-center gap-2 transition-colors"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-ice" />
          </button>
        </div>

        <div className="pt-6 border-t border-hairline flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-ink-muted">
          <p>
            {footer.copyright ||
              `© ${new Date().getFullYear()} A S M Maghferat Takmim. All rights reserved.`}
          </p>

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
                  className="w-8 h-8 rounded-full ice-card text-ink-secondary hover:text-ice flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
