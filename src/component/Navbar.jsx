"use client";

import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "../context/PortfolioContext";
import { useStudioTheme } from "../context/ThemeContext";
import { SlideSwapText } from "./KineticText";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("banner");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { portfolioData } = usePortfolio();
  const { theme, toggleTheme } = useStudioTheme();
  const personal = portfolioData?.personal || {};
  const resume = personal.resume || "/assets/My_Resume.pdf";

  const navLinks = [
    { id: "banner", label: "Home" },
    { id: "about", label: "About" },
    { id: "skill", label: "Skills" },
    { id: "project", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = ["banner", "about", "skill", "project", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 160 && rect.bottom >= 160;
      });
      if (current) {
        setActiveSection(current);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (pathname !== "/") {
      router.push(`/#${sectionId}`);
      setMobileMenuOpen(false);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 84,
        behavior: "smooth",
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-5xl mx-auto rounded-full transition-all duration-300 px-4 sm:px-5 py-2.5 flex items-center justify-between ice-card ${
          isScrolled ? "border-strong" : "border-hairline"
        }`}
      >
        {/* Brand Identity */}
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              scrollToSection("banner");
            }
          }}
          className="flex items-center gap-2.5 group"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-strong bg-surface-elevated">
            <Image
              src={personal.profileImage || "/assets/Takmim (2).jpg"}
              alt="Takmim"
              width={32}
              height={32}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-ink">
            Takmim<span className="text-ice">.</span>
          </span>
        </Link>

        {/* Clean 5-Section Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 px-1.5 py-1 rounded-full bg-surface-elevated/60 border border-hairline"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id && pathname === "/";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                  isActive ? "text-ink font-semibold" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="iceNavActive"
                    className="absolute inset-0 rounded-full bg-ice-soft border border-strong"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Cool Dark or Frost Light Theme"
            className="w-9 h-9 rounded-full bg-surface-elevated/70 border border-hairline hover:border-strong text-ink-secondary hover:text-ink flex items-center justify-center transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-ice" />
            ) : (
              <Moon className="w-4 h-4 text-ink-secondary" />
            )}
          </button>

          {resume && (
            <a
              href={resume}
              download="Takmim_Resume.pdf"
              className="group hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-ink text-canvas hover:opacity-95 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <SlideSwapText>Resume</SlideSwapText>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-full bg-surface-elevated border border-hairline text-ink flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-2.5 max-w-5xl mx-auto rounded-3xl ice-card p-5 space-y-3"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left py-2.5 px-4 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    activeSection === item.id
                      ? "bg-ice-soft text-ice border border-strong font-semibold"
                      : "text-ink-secondary hover:text-ink hover:bg-surface-elevated/50"
                  }`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-ice" />
                  )}
                </button>
              ))}
            </div>

            {resume && (
              <div className="pt-2 border-t border-hairline">
                <a
                  href={resume}
                  download="Takmim_Resume.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold bg-ink text-canvas"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
