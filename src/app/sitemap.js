import { defaultPortfolioData } from "../utils/portfolioData";
import { getSiteUrl } from "../utils/siteUrl";

export default function sitemap() {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const projectRoutes = (defaultPortfolioData.projects || []).map((project) => ({
    url: `${baseUrl}/project/${project.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
