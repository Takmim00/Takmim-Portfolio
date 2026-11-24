import Navbar from "../component/Navbar";
import Banner from "../component/Banner";
import AboutMe from "../component/AboutMe";
import Skill from "../component/Skill";
import Project from "../component/Project";
import Contact from "../component/Contact";
import Footer from "../component/Footer";
import ScrollProgress from "../component/ScrollProgress";
import BackgroundStageLoader from "../component/BackgroundStageLoader";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-canvas text-ink relative overflow-x-hidden">
      {/* Deferred Non-Blocking 3D Ice Architecture + Corner Rive Ambient Background */}
      <BackgroundStageLoader />

      {/* Hairline Ice Scroll Progress */}
      <ScrollProgress />

      {/* Clean Floating Frosted-Ice Navbar */}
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
  );
}
