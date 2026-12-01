import Navbar from "../component/Navbar";
import Banner from "../component/Banner";
import AboutMe from "../component/AboutMe";
import Skill from "../component/Skill";
import Project from "../component/Project";
import Contact from "../component/Contact";
import Footer from "../component/Footer";
import ScrollProgress from "../component/ScrollProgress";
import BackgroundStageLoader from "../component/BackgroundStageLoader";
import SmoothScrollProvider from "../component/SmoothScrollProvider";
import SitePreloader from "../component/SitePreloader";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <SitePreloader />
      <div className="flex flex-col min-h-screen bg-canvas atelier-atmosphere text-ink relative overflow-x-clip">
        {/* Scroll-Scrubbed Living GLSL WebGL Fluid + Depth Particle Stage & Custom Cursor */}
        <BackgroundStageLoader />

        {/* Subtle Editorial Grain */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[1] editorial-grain"
        />

        {/* Hairline Electric-Lime Scroll Progress */}
        <ScrollProgress />

        {/* Smart Collapsing Editorial Navbar */}
        <Navbar />

        <main className="relative z-10 flex-grow">
          <div id="banner">
            <Banner />
          </div>
          <AboutMe />
          <Skill />
          <Project />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
