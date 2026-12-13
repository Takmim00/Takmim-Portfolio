// Default portfolio data structure (Zero Firebase / Zero DaisyUI)
export const defaultPortfolioData = {
  personal: {
    name: "A S M Maghferat Takmim",
    title: "Full-Stack Developer",
    titles: [
      "Full-Stack Developer",
      "Web & Mobile App Architect",
      "AI & Automation Engineer",
      "UI/UX Product Builder",
    ],
    bio: "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications that deliver clean UI/UX, strong architecture, and reliable performance.",
    experience: "4+ Years",
    profileImage: "/assets/takmim-studio.jpg",
    resume: "/assets/My_Resume.pdf",
    logo: "/logo.png",
  },
  contact: {
    email: "takmimm@gmail.com",
    phone: "+880 1824096141",
    location: "Alangkar, Chittagong, Bangladesh",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/asm-maghferat-takmim89/",
    github: "https://github.com/Takmim00",
    instagram: "https://www.instagram.com/takmim_00/",
    twitter: "https://x.com/MTakmim58515",
    discord:
      "https://discord.com/channels/778521112262344714/778521112262344717",
    facebook: "https://www.facebook.com/takmim00",
  },
  about: {
    description:
      "Full-Stack Developer with 4+ years of experience building modern, scalable, and AI-powered Web & Mobile applications. I specialize in building full-stack web and mobile solutions using modern frameworks and scalable backend technologies, combined with AI integrations, chatbots, automation, and machine learning models. I create fast, secure, and user-friendly mobile apps, AI-powered systems, and custom business websites that deliver clean UI/UX, strong architecture and reliable performance. My goal is to turn your ideas into powerful digital products.",
    image: "/assets/studio-craft.jpg",
  },
  skills: [
    {
      id: 1,
      name: "Next.js",
      icon: "SiNextdotjs",
      level: 96,
      category: "frontend",
      description: "App Router, SSR/ISR & high-performance web architecture",
    },
    {
      id: 2,
      name: "React",
      icon: "RiReactjsLine",
      level: 96,
      category: "frontend",
      description: "Scalable component systems, state & interactive UI",
    },
    {
      id: 3,
      name: "React Native",
      icon: "TbDeviceMobileCode",
      level: 92,
      category: "mobile",
      description: "Cross-platform iOS & Android mobile applications",
    },
    {
      id: 4,
      name: "TypeScript / JS",
      icon: "TbBrandTypescript",
      level: 94,
      category: "frontend",
      description: "Type-safe full-stack engineering & modern ESNext",
    },
    {
      id: 5,
      name: "Tailwind CSS",
      icon: "RiTailwindCssFill",
      level: 98,
      category: "frontend",
      description: "Precision UI systems, responsive grids & fluid motion",
    },
    {
      id: 6,
      name: "Node.js",
      icon: "FaNodeJs",
      level: 94,
      category: "backend",
      description: "High-throughput APIs, microservices & real-time backends",
    },
    {
      id: 7,
      name: "Express.js",
      icon: "SiExpress",
      level: 94,
      category: "backend",
      description: "Secure REST architectures, JWT auth & middleware pipelines",
    },
    {
      id: 8,
      name: "MongoDB",
      icon: "SiMongodb",
      level: 93,
      category: "backend",
      description: "Document modeling, indexing & aggregation pipelines",
    },
    {
      id: 9,
      name: "PostgreSQL",
      icon: "SiPostgresql",
      level: 90,
      category: "backend",
      description: "Relational schema design, transactions & scalable queries",
    },
    {
      id: 10,
      name: "AI & LLM Systems",
      icon: "TbBrain",
      level: 92,
      category: "ai",
      description: "AI chatbots, RAG pipelines, workflow automation & ML APIs",
    },
    {
      id: 11,
      name: "Figma UI/UX",
      icon: "FaFigma",
      level: 93,
      category: "tools",
      description: "Wireframing, design tokens & interactive product prototyping",
    },
    {
      id: 12,
      name: "Git & Cloud CI",
      icon: "FaGithub",
      level: 95,
      category: "tools",
      description: "Version control, automated deployments & production ops",
    },
  ],
  projects: [
    {
      id: 4,
      title: "VitaCare Hub",
      role: "Full-Stack & Gemini AI Architecture",
      year: "2026",
      bifDescription:
        "An all-in-one AI-powered healthcare platform for specialist appointments, 24/7 emergency ambulance dispatch, blood bank coordination, and Gemini AI triage.",
      description:
        "VitaCare Hub is an all-in-one AI-powered smart healthcare and doctor appointment platform built with Next.js 15, React 19, MongoDB, NextAuth, Tailwind CSS v4, and Google Gemini AI. Patients can search verified specialists and book instant appointments, chat 24/7 with the Ask-Med AI health assistant, dispatch ICU/AC emergency ambulances with live tracking, and coordinate urgent blood donations—backed by dedicated Patient, Doctor, and Admin role-based workspaces.",
      image: "/assets/vitacare-banner.png",
      liveLink: "https://vitacare-hub.vercel.app/",
      clientRepo: "https://github.com/Takmim00/vitacare-hub",
      category: "AI & Healthcare",
      features: [
        "Ask-Med 24/7 conversational AI health assistant powered by Google Gemini AI",
        "Verified specialist directory with instant booking & Patient, Doctor, and Admin dashboards",
        "24/7 emergency ICU/AC ambulance dispatch & community blood bank donor network",
        "NextAuth.js (Credentials + Google OAuth) & MongoDB Atlas with Mongoose ODM",
      ],
      technology: [
        "Next.js 15",
        "React 19",
        "Tailwind CSS v4",
        "MongoDB",
        "Mongoose",
        "NextAuth.js",
        "Google Gemini AI",
        "React Query",
      ],
    },
    {
      id: 1,
      title: "StudyHive",
      role: "Full-Stack Architecture & UI/UX",
      year: "2026",
      bifDescription:
        "Modern full-stack EdTech platform built with Next.js 15, MongoDB Atlas, and Stripe—connecting students and verified tutors with interactive Study Passes and an animated Owl mascot.",
      description:
        "StudyHive is a modern full-stack collaborative learning and live tutoring platform built with Next.js 15 App Router, MongoDB Atlas, Stripe Elements, and Firebase Authentication. Students browse and book live study sessions through an interactive 3D Stripe checkout with a playful animated owl mascot, access perforated Personal Study Passes, and manage study notes and course materials, while tutors publish sessions and admins oversee platform analytics with Recharts and role-based permissions.",
      image: "/assets/studyhive-banner.jpg",
      liveLink: "https://study-hive-steel.vercel.app/",
      clientRepo: "https://github.com/Takmim00/Study-Hive",
      category: "EdTech",
      features: [
        "Role-guarded Student, Tutor & Admin workspaces with Recharts analytics",
        "3D interactive Stripe card checkout & animated Owl mascot micro-interactions",
        "Perforated Personal Study Passes, shared tutor materials & personal study notes",
        "Unified Next.js 15 App Router API routes with MongoDB Atlas, Firebase Auth & JWT",
      ],
      technology: [
        "Next.js 15",
        "React 18",
        "Tailwind CSS",
        "MongoDB Atlas",
        "Stripe",
        "Firebase Auth",
        "React Query",
        "Recharts",
      ],
    },
    {
      id: 5,
      title: "GreenHarvest",
      role: "Frontend Architecture & UI/UX",
      year: "2026",
      bifDescription:
        "Modern organic grocery e-commerce frontend built with React 19, Vite, Tailwind CSS v4, and Redux Toolkit—featuring Shopery-inspired product discovery, cart, wishlist, and checkout UI.",
      description:
        "GreenHarvest is a responsive organic grocery e-commerce web application engineered with React 19, Vite, Tailwind CSS v4, Redux Toolkit, and GSAP animations. Built as the frontend architecture for a Django REST backend, it delivers category-based product browsing, price-range and attribute filtering, quick-view product modals, real-time Redux shopping cart and wishlist management, user and admin dashboards, and Stripe & SSLCommerz checkout flows.",
      image: "/assets/green-harvest-banner.jpg",
      liveLink: "https://green-harvest-seven.vercel.app/",
      clientRepo: "https://github.com/Takmim00/Green-Harvest",
      category: "E-Commerce",
      features: [
        "Shopery-inspired organic grocery storefront with category & price-range filtering",
        "Real-time Redux Toolkit shopping cart, wishlist & interactive product quick-view modals",
        "Smooth GSAP & Swiper animations with responsive desktop, tablet & mobile layouts",
        "Checkout UI supporting Stripe & SSLCommerz gateways plus user & admin dashboards",
      ],
      technology: [
        "React 19",
        "Vite",
        "Tailwind CSS v4",
        "Redux Toolkit",
        "React Router",
        "Axios",
        "GSAP",
        "Swiper",
      ],
    },
    {
      id: 3,
      title: "Car Rental Platform",
      role: "Full-Stack Web Application",
      year: "2025",
      bifDescription:
        "Modern fleet reservation & business management system with instant availability search and booking analytics.",
      description:
        "Built for individuals and businesses to reserve vehicles effortlessly. Features instant fleet search and price filtering, real-time date availability checks, Cloudinary vehicle media pipelines, and interactive Chart.js revenue/booking analytics.",
      image: "https://i.ibb.co/GWY3xp8/car-rental.png",
      liveLink: "https://car-rental-8afd6.web.app/",
      clientRepo: "https://github.com/Takmim00/Car-rental-client",
      serverRepo: "https://github.com/Takmim00/Car-rental-server",
      category: "Business",
      features: [
        "Advanced fleet filtering, sorting & real-time availability engine",
        "Cloudinary image optimization & full vehicle CRUD dashboard",
        "Interactive reservation metrics powered by Chart.js",
        "Secure token-authenticated booking lifecycle",
      ],
      technology: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Cloudinary",
        "React Hook Form",
        "Chart.js",
      ],
    },
    {
      id: 2,
      title: "Chill Gamer",
      role: "Product UI & Full-Stack",
      year: "2024",
      bifDescription:
        "High-speed community review & game discovery platform with custom sorting, ratings, and personal watchlists.",
      description:
        "Chill Gamer provides a clean, fast interface for exploring, publishing, and curating game reviews. Focused on responsive UI/UX, instant genre and rating filters, authenticated user profiles, and personal watchlist management.",
      image: "https://i.ibb.co/HgMG44p/gamex.png",
      liveLink: "https://chill-gamer-8a201.web.app/",
      clientRepo: "https://github.com/Takmim00/Chill-gamer-client",
      serverRepo: "https://github.com/Takmim00/Chill-gamer-server",
      category: "Platform",
      features: [
        "Instant client/server filtering by genre, year & rating score",
        "Personal game watchlist & full review CRUD workflows",
        "Clean responsive UI hierarchy & micro-feedback states",
        "REST API backend with Express.js & MongoDB",
      ],
      technology: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "React Router",
      ],
    },
  ],
  footer: {
    copyright: "© 2026 A S M Maghferat Takmim. All rights reserved.",
    links: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skill" },
      { label: "Projects", href: "#project" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

const STORAGE_KEY = "takmim_portfolio_v6";

export const getPortfolioData = () => {
  if (typeof window === "undefined") {
    return defaultPortfolioData;
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Error reading portfolio data:", error);
  }
  return defaultPortfolioData;
};

export const savePortfolioData = (data) => {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Error saving portfolio data:", error);
    return false;
  }
};

export const resetPortfolioData = () => {
  if (typeof window === "undefined") return false;
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Error resetting portfolio data:", error);
    return false;
  }
};

export const updatePortfolioSection = (section, data) => {
  try {
    const currentData = getPortfolioData();
    const updatedData = {
      ...currentData,
      [section]: data,
    };
    return savePortfolioData(updatedData);
  } catch (error) {
    console.error("Error updating portfolio section:", error);
    return false;
  }
};
