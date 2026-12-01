import Navbar from "../../../component/Navbar";
import ProjectDetails from "../../../component/ProjectDetails";
import Footer from "../../../component/Footer";
import ScrollProgress from "../../../component/ScrollProgress";
import BackgroundStageLoader from "../../../component/BackgroundStageLoader";
import SmoothScrollProvider from "../../../component/SmoothScrollProvider";

export const metadata = {
  title: "Case Study | Takmim Portfolio",
  description:
    "Detailed architectural overview and technical showcase of the selected project.",
};

export default function ProjectPage() {
  return (
    <SmoothScrollProvider>
      <div className="flex flex-col min-h-screen bg-canvas atelier-atmosphere text-ink relative overflow-x-clip">
        {/* Living Scroll WebGL Background & Custom Cursor */}
        <BackgroundStageLoader />

        {/* Subtle Editorial Grain */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[1] editorial-grain"
        />

        {/* Scroll Progress Bar */}
        <ScrollProgress />

        <Navbar />

        <main className="relative z-10 flex-grow pt-24">
          <ProjectDetails />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
