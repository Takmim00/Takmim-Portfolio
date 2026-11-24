"use client";

import { useEffect, useState } from "react";

export default function SpotlightBackground() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#070a13]">
      {/* Subtle radial ambient gradients for rich, luxurious depth */}
      <div className="absolute -top-32 -left-32 w-[42rem] h-[42rem] bg-indigo-600/[0.08] rounded-full blur-[160px]" />
      <div className="absolute top-1/3 -right-32 w-[46rem] h-[46rem] bg-violet-600/[0.08] rounded-full blur-[180px]" />
      <div className="absolute -bottom-32 left-1/4 w-[40rem] h-[40rem] bg-cyan-600/[0.07] rounded-full blur-[160px]" />

      {/* Gentle Interactive Cursor Spotlight */}
      <div
        className="absolute rounded-full transition-transform duration-100 ease-out blur-[120px]"
        style={{
          width: "600px",
          height: "600px",
          transform: `translate(${mousePosition.x - 300}px, ${mousePosition.y - 300}px)`,
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(139, 92, 246, 0.08) 35%, rgba(6, 182, 212, 0.04) 65%, transparent 75%)",
        }}
      />

      {/* Delicate, subtle dot matrix texture for depth */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
    </div>
  );
}
