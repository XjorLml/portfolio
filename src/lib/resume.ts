import { education, getLiveLinks, getProjects, getRoles, profile, skills } from "@/content";
import { getSiteUrl } from "@/lib/site";

/**
 * The résumé as JSON Resume (https://jsonresume.org/schema), built from the same
 * content as the pages. Only published, non-private items are included, and the
 * phone number and street address are never part of the content.
 */
export function buildResume() {
  const github = new URL(profile.links.github);

  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: profile.name,
      label: profile.title,
      email: profile.email,
      url: getSiteUrl(),
      summary: `${profile.headline} ${profile.subline}`,
      location: { city: "Manila", countryCode: "PH" },
      profiles: [
        { network: "GitHub", username: github.pathname.replace(/^\//, ""), url: profile.links.github },
        { network: "LinkedIn", url: profile.links.linkedin },
      ],
    },
    work: getRoles().map((role) => ({
      name: role.company,
      position: role.title,
      location: role.place,
      description: role.about,
      startDate: role.start,
      ...(role.end ? { endDate: role.end } : {}),
      summary: role.summary,
      highlights: role.entries.map((entry) => entry.text),
    })),
    projects: getProjects().map((project) => ({
      name: project.name,
      description: `${project.summary} ${project.description}`,
      startDate: project.start,
      endDate: project.end,
      keywords: project.stack,
      highlights: project.built,
      type: project.kind,
      ...(getLiveLinks(project)[0] ? { url: getLiveLinks(project)[0].url } : {}),
    })),
    education: education.map((item) => ({
      institution: item.school,
      area: item.qualification,
      startDate: item.start,
      endDate: item.end,
    })),
    awards: education
      .filter((item) => item.honours)
      .map((item) => ({ title: item.honours, awarder: item.school })),
    skills: skills.map((row) => ({ name: row.layer, keywords: row.items })),
  };
}
