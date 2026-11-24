"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Download, ArrowRight, MapPin, Sparkles, Code2, Layers, Cpu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaDiscord, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { RiReactjsLine } from "react-icons/ri";
import { usePortfolio } from "../context/PortfolioContext";

// Typewriter component with clean cursor
const TypewriterEffect = ({ words = ["Frontend Developer"], speed = 90 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(speed);

  useEffect(() => {
    const word = words[currentWordIndex] || "Frontend Developer";

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        setTypingSpeed(speed);

        if (currentText === word) {
          setTypingSpeed(2200);
          setIsDeleting(true);
        }
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        setTypingSpeed(speed / 2);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, speed]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 font-bold">
      {currentText}
      <span className="text-indigo-400 animate-pulse ml-0.5">|</span>
    </span>
  );
};

export default function Banner() {
  const { portfolioData } = usePortfolio();
  const personal = portfolioData.personal || {};
  const social = portfolioData.social || {};
  const contact = portfolioData.contact || {};

  const titles = personal.titles && personal.titles.length > 0
    ? personal.titles
    : ["Frontend Developer", "React & Next.js Specialist", "UI/UX Enthusiast"];

  const socialLinks = [
    { icon: FaLinkedin, href: social.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: social.github, label: "GitHub" },
    { icon: FaXTwitter, href: social.twitter, label: "X" },
    { icon: FaInstagram, href: social.instagram, label: "Instagram" },
    { icon: FaDiscord, href: social.discord, label: "Discord" },
    { icon: FaFacebook, href: social.facebook, label: "Facebook" },
  ].filter((item) => item.href);

  // 3D Parallax Tilt for Avatar Card on Mouse
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-(y / rect.height) * 15);
    setRotateY((x / rect.width) * 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Scroll-linked scrubbed animation (Shopify Editions style)
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Hero avatar travels down, rotates and fades as you scroll down towards About!
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const avatarScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const avatarOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.8, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[96vh] pt-36 md:pt-42 pb-24 flex items-center justify-center overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Greeting, Headline, Narrative & Actions (7 cols) */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Friendly Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-[0_0_20px_rgba(99,102,241,0.15)] group hover:border-indigo-400/40 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-gray-300">
                Available for New Projects & Roles
              </span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-base sm:text-lg text-indigo-300 font-medium tracking-wide">
                Hello, I'm
              </p>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                {personal.name || "A S M Maghferat Takmim"}
              </h1>
              <div className="text-xl sm:text-2xl md:text-3xl font-light text-gray-300 pt-1">
                Passionate{" "}
                <TypewriterEffect words={titles} />
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed font-normal">
              {personal.bio ||
                "I craft beautiful, responsive, and user-friendly interfaces that deliver exceptional user experiences."}
            </p>

            {/* Quick Feature Badges */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-gray-300 bg-white/[0.03] border border-white/10">
                <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                Frontend Specialist
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-gray-300 bg-white/[0.03] border border-white/10">
                <Layers className="w-3.5 h-3.5 text-purple-400" />
                Full-Stack Capabilities
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-gray-300 bg-white/[0.03] border border-white/10">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                Interactive 3D Motion
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#project"
                className="relative group px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-600 hover:opacity-95 shadow-[0_0_25px_rgba(99,102,241,0.45)] transition-all duration-300 flex items-center gap-2 hover:scale-[1.02]"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {personal.resume && (
                <a
                  href={personal.resume}
                  download="Takmim_Resume.pdf"
                  className="px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base text-gray-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-indigo-400/50 backdrop-blur-xl transition-all duration-300 flex items-center gap-2 hover:scale-[1.02]"
                >
                  <Download className="w-4 h-4 text-indigo-400" />
                  <span>Download CV</span>
                </a>
              )}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-medium mr-1">
                Connect:
              </span>
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white hover:border-indigo-400 hover:bg-indigo-500/20 shadow-md transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Scroll-Animated 3D Floating Avatar Orb (5 cols) */}
          <motion.div
            style={{
              y: avatarY,
              scale: avatarScale,
              opacity: avatarOpacity,
            }}
            className="lg:col-span-5 relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                transition: "transform 0.15s ease-out",
              }}
              className="relative w-full max-w-[380px] aspect-square flex items-center justify-center"
            >
              {/* Outer Glowing Concentric Orbit Ring 1 */}
              <div className="absolute inset-0 rounded-full border border-indigo-500/25 animate-spin-slow pointer-events-none" />
              
              {/* Outer Glowing Orbit Ring 2 with pulsing glow */}
              <div className="absolute -inset-4 rounded-full border border-purple-500/15 pointer-events-none shadow-[0_0_50px_rgba(99,102,241,0.2)]" />

              {/* Circular Avatar Main Orb */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2.5 bg-gradient-to-tr from-indigo-500/30 via-purple-500/30 to-cyan-500/30 backdrop-blur-2xl border-2 border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(99,102,241,0.3)] group overflow-hidden">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <img
                    src="/assets/Takmim (2).jpg"
                    alt={personal.name || "Takmim"}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Orbit Pill 1: Top Right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 right-0 sm:-right-4 px-4 py-2 rounded-full bg-[#0b101e]/90 border border-indigo-400/40 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-2 text-xs font-semibold text-white pointer-events-none"
              >
                <RiReactjsLine className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                <span>React Specialist</span>
              </motion.div>

              {/* Floating Orbit Pill 2: Bottom Left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-3 left-0 sm:-left-4 px-4 py-2 rounded-full bg-[#0b101e]/90 border border-purple-400/40 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-2 text-xs font-semibold text-white pointer-events-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{personal.experience || "0+ Years"} Exp</span>
              </motion.div>

              {/* Floating Orbit Pill 3: Bottom Right */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-6 right-0 sm:-right-6 px-3.5 py-1.5 rounded-full bg-[#0b101e]/90 border border-emerald-400/30 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-1.5 text-[11px] font-medium text-gray-300 pointer-events-none"
              >
                <MapPin className="w-3 h-3 text-emerald-400" />
                <span>Chittagong, BD</span>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
