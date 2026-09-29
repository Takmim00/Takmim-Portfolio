import Navbar from "../../../component/Navbar";
import ProjectDetails from "../../../component/ProjectDetails";
import Footer from "../../../component/Footer";

export const metadata = {
  title: "Project Details | Takmim Portfolio",
  description: "Detailed overview and technical showcase of the selected project.",
};

export default function ProjectPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <ProjectDetails />
      </main>
      <Footer />
    </div>
  );
}
