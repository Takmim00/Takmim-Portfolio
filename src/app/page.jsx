import Navbar from "../component/Navbar";
import Banner from "../component/Banner";
import AboutMe from "../component/AboutMe";
import Skill from "../component/Skill";
import Project from "../component/Project";
import Contact from "../component/Contact";
import Footer from "../component/Footer";

export const metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "A S M Maghferat Takmim — Full-Stack Web, Mobile & AI Developer",
    description:
      "4+ years building scalable Web & Mobile apps, AI integrations, and clean UI/UX digital products.",
    type: "website",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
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
    </>
  );
}
