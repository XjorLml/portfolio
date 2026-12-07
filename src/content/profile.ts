import { Profile, SkillRow } from "./schema";

export const profile = Profile.parse({
  name: "Lemnuel Lumaban",
  title: "Full-Stack Software Developer",
  headline: "Full-stack developer who owns the parts that have to work.",
  headlineMark: "have to work.",
  subline:
    "I build for the moment things go wrong: the dropped call, the retried payment, the bad deploy.",
  location: "Manila, Philippines",
  locationShort: "Manila, PH",
  timezone: "UTC+8",
  email: "lumaban.lemnuel.1@gmail.com",
  links: {
    github: "https://github.com/XjorLml",
    linkedin: "https://linkedin.com/in/lemnuel-lumaban-046212253",
  },
});

/** Grouped exactly as on the résumé. */
export const skills = SkillRow.array().parse([
  { layer: "Languages", items: ["TypeScript", "JavaScript", "Go", "C#", "SQL"] },
  {
    layer: "Frontend",
    items: ["React", "Next.js", ".NET Framework", "Material UI", "Tailwind CSS", "React Query"],
  },
  {
    layer: "Backend",
    items: [
      "Gin",
      "GORM",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "WebSocket",
      "WebRTC",
      "Server-Sent Events",
    ],
  },
  { layer: "Database", items: ["SQL Server", "MySQL", "Supabase", "Redis"] },
  {
    layer: "Tools",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Postman",
      "Trello",
      "Vitest",
      "Playwright",
      "nginx",
      "pm2",
      "Agile/Scrum",
      "AWS (EC2, S3, RDS)",
    ],
  },
]);
