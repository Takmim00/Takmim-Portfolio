import Navbar from "../../../component/Navbar";
import ProjectDetails from "../../../component/ProjectDetails";
import Footer from "../../../component/Footer";
import { defaultPortfolioData } from "../../../utils/portfolioData";

export const dynamicParams = true;

export function generateStaticParams() {
  return (defaultPortfolioData.projects || []).map((project) => ({
    id: String(project.id),
  }));
}

export const metadata = {
  title: "Case Study | Takmim Portfolio",
  description:
    "Detailed architectural overview and technical showcase of the selected project.",
};

export default function ProjectPage() {
  return (
    <>
      <Navbar />

      <main className="relative z-10 flex-grow pt-24">
        <ProjectDetails />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}
