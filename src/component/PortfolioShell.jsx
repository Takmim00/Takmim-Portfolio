"use client";

import { usePathname } from "next/navigation";
import SmoothScrollProvider from "./SmoothScrollProvider";
import BackgroundStageLoader from "./BackgroundStageLoader";
import ScrollProgress from "./ScrollProgress";
import SitePreloader from "./SitePreloader";

export default function PortfolioShell({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return children;
  }

  return (
    <SmoothScrollProvider>
      <SitePreloader />
      <div className="flex flex-col min-h-screen bg-canvas atelier-atmosphere text-ink relative overflow-x-clip">
        {/* Persistent Living WebGL Background & Custom Cursor (never re-initializes across routes) */}
        <BackgroundStageLoader />

        {/* Subtle Editorial Grain */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[1] editorial-grain"
        />

        {/* Hairline Electric-Lime Scroll Progress */}
        <ScrollProgress />

        {children}
      </div>
    </SmoothScrollProvider>
  );
}
