import { defaultPortfolioData } from "../../utils/portfolioData";
import { getSiteUrl } from "../../utils/siteUrl";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = getSiteUrl();
  const { personal, contact, social, skills = [], projects = [] } =
    defaultPortfolioData;

  const projectLines = projects.map((project) => {
    const summary = project.bifDescription || project.description;
    const meta = [project.year, project.category].filter(Boolean).join(", ");
    const extras = [
      project.liveLink ? `Live: ${project.liveLink}` : null,
      project.clientRepo ? `Code: ${project.clientRepo}` : null,
    ].filter(Boolean);
    const suffix = [meta ? `(${meta})` : null, extras.length ? extras.join(" | ") : null]
      .filter(Boolean)
      .join(" — ");

    return `- [${project.title}](${baseUrl}/project/${project.id}): ${summary}${suffix ? ` ${suffix}` : ""}`;
  });

  const skillLines = skills.map(
    (skill) => `- **${skill.name}**: ${skill.description}`
  );

  const profileLines = [
    `- Website: ${baseUrl}/`,
    contact.email ? `- Email: ${contact.email}` : null,
    contact.location ? `- Location: ${contact.location}` : null,
    social.github ? `- GitHub: ${social.github}` : null,
    social.linkedin ? `- LinkedIn: ${social.linkedin}` : null,
    social.twitter ? `- X (Twitter): ${social.twitter}` : null,
    social.instagram ? `- Instagram: ${social.instagram}` : null,
    social.facebook ? `- Facebook: ${social.facebook}` : null,
  ].filter(Boolean);

  const sections = [
    `# ${personal.name}`,
    "",
    `> Official portfolio of ${personal.name} (Takmim), a ${personal.title} with ${personal.experience} of experience based in ${contact.location}. Canonical URL: ${baseUrl}/`,
    "",
    `Roles: ${(personal.titles || []).join(", ")}. ${personal.bio}`,
    "",
    "## Primary Links",
    "",
    `- [Homepage](${baseUrl}/): Portfolio overview, selected work, skills, and contact information`,
    `- [Full LLM Context](${baseUrl}/llms-full.txt): Detailed Markdown profile, categorized skills, and full project case studies`,
    `- [Resume (PDF)](${baseUrl}${personal.resume}): Downloadable resume`,
    `- [Sitemap](${baseUrl}/sitemap.xml): XML sitemap of all public pages`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Core Skills",
    "",
    ...skillLines,
    "",
    "## Official Profiles & Contact",
    "",
    ...profileLines,
    "",
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
