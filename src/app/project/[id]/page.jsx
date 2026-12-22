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

export function generateMetadata({ params }) {
  const project = (defaultPortfolioData.projects || []).find(
    (p) => String(p.id) === String(params.id)
  );

  if (!project) {
    return {
      title: "Project Not Found | Takmim Portfolio",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${project.title} — Case Study | A S M Maghferat Takmim`;
  const description =
    project.bifDescription ||
    project.description ||
    "Detailed architectural overview and technical showcase of the selected project.";
  const path = `/project/${project.id}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: path,
      ...(project.image ? { images: [{ url: project.image }] } : {}),
    },
  };
}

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
