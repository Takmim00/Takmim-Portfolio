import Navbar from "../component/Navbar";
import Banner from "../component/Banner";
import AboutMe from "../component/AboutMe";
import Skill from "../component/Skill";
import Project from "../component/Project";
import Contact from "../component/Contact";
import Footer from "../component/Footer";
import ScrollProgress from "../component/ScrollProgress";
import SpotlightBackground from "../component/SpotlightBackground";
import Clean3DFloatingUniverse from "../component/Clean3DFloatingUniverse";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#070a13] text-white selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Friendly, Highly Aesthetic 3D Ambient Universe */}
      <Clean3DFloatingUniverse />
      
      {/* Soft Radial Ambient Lighting & Spotlight */}
      <SpotlightBackground />
      
      {/* Scroll Progress Bar & Floating Back to Top */}
      <ScrollProgress />
      
      {/* Clean Floating Capsule Navigation */}
      <Navbar />

      <main className="relative z-10">
        <div id="banner">
          <Banner />
        </div>
        <div id="about">
          <AboutMe />
        </div>
        <div id="skill">
          <Skill />
        </div>
        <div id="project">
          <Project />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
