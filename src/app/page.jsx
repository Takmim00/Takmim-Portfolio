import Navbar from "../component/Navbar";
import Banner from "../component/Banner";
import AboutMe from "../component/AboutMe";
import Skill from "../component/Skill";
import Project from "../component/Project";
import Contact from "../component/Contact";
import Footer from "../component/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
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
      <Footer />
    </div>
  );
}
