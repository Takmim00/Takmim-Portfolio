import { defaultPortfolioData } from "../../utils/portfolioData";
import { getSiteUrl } from "../../utils/siteUrl";

export const dynamic = "force-static";

const CATEGORY_LABELS = {
  frontend: "Frontend",
  mobile: "Mobile",
  backend: "Backend",
  ai: "AI & Automation",
  tools: "Design & DevOps Tools",
};

const CATEGORY_ORDER = ["frontend", "mobile", "backend", "ai", "tools"];

export function GET() {
  const baseUrl = getSiteUrl();
  const { personal, contact, social, about, skills = [], projects = [] } =
    defaultPortfolioData;

  const groupedSkills = new Map();
  for (const skill of skills) {
    const key = skill.category || "other";
    if (!groupedSkills.has(key)) {
      groupedSkills.set(key, []);
    }
    groupedSkills.get(key).push(skill);
  }

  const orderedCategories = [
    ...CATEGORY_ORDER.filter((c) => groupedSkills.has(c)),
    ...[...groupedSkills.keys()].filter((c) => !CATEGORY_ORDER.includes(c)),
  ];

  const skillSections = orderedCategories.flatMap((category) => {
    const label = CATEGORY_LABELS[category] || category;
    const items = groupedSkills
      .get(category)
      .map((skill) => `- **${skill.name}**: ${skill.description}`);
    return [`### ${label}`, "", ...items, ""];
  });

  const projectSections = projects.flatMap((project) => {
    const headingYear = project.year ? ` (${project.year})` : "";
    const links = [
      `- Case Study: ${baseUrl}/project/${project.id}`,
      project.liveLink ? `- Live Demo: ${project.liveLink}` : null,
      project.clientRepo ? `- Client Repository: ${project.clientRepo}` : null,
      project.serverRepo ? `- Server Repository: ${project.serverRepo}` : null,
    ].filter(Boolean);

    const featureLines = (project.features || []).map(
      (feature) => `- ${feature}`
    );

    const techLine =
      project.technology && project.technology.length
        ? `**Tech Stack:** ${project.technology.join(", ")}`
        : null;

    return [
      `### ${project.title}${headingYear}`,
      "",
      `**Role:** ${project.role || "Full-Stack Developer"} | **Category:** ${project.category || "Software Engineering"}`,
      "",
      ...links,
      "",
      project.description || project.bifDescription || "",
      "",
      ...(featureLines.length
        ? ["**Key Features:**", ...featureLines, ""]
        : []),
      ...(techLine ? [techLine, ""] : []),
    ];
  });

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

  const lines = [
    `# ${personal.name} — Full Portfolio Context`,
    "",
    `> Comprehensive reference profile for ${personal.name} (Takmim), a ${personal.title} with ${personal.experience} of experience based in ${contact.location}.`,
    `> Canonical URL: ${baseUrl}/ | Concise index: ${baseUrl}/llms.txt`,
    "",
    "## About",
    "",
    about?.description || personal.bio,
    "",
    `- **Roles:** ${(personal.titles || []).join(", ")}`,
    `- **Experience:** ${personal.experience}`,
    `- **Location:** ${contact.location}`,
    `- **Email:** ${contact.email}`,
    `- **Resume (PDF):** ${baseUrl}${personal.resume}`,
    "",
    "## Skills & Expertise",
    "",
    ...skillSections,
    "## Project Case Studies",
    "",
    ...projectSections,
    "## Official Profiles",
    "",
    ...profileLines,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
