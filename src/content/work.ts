import { CaseStudy } from "./schema";

const lifesaver = {
  where: "Lifesaver Medicords",
  start: "2025-08",
  notes: ["Details are generalised, and third parties are not named."],
  status: "published",
  visibility: "sanitized",
} as const;

/**
 * Case-study metadata. Each body lives in src/content/work/<slug>.mdx.
 * Order here is the order on /work.
 */
export const caseStudies = CaseStudy.array().parse([
  {
    ...lifesaver,
    slug: "subscription-billing",
    title: "Subscription billing",
    pathLine: { from: "payment retried", to: "charged once" },
    summary:
      "Renewals on a payment provider's card vault that are idempotent and enforced on the server.",
    stack: ["Next.js", "Go", "MySQL", "Redis", "AWS"],
    homeOrder: 1,
  },
  {
    ...lifesaver,
    slug: "release-process",
    title: "Release process",
    pathLine: { from: "bad deploy", to: "one-command rollback" },
    summary: "Zero-downtime deploys to AWS EC2, with one-command rollback and CI on GitHub Actions.",
    stack: ["GitHub Actions", "AWS EC2"],
    homeOrder: 2,
  },
  {
    slug: "srrv-admin-dashboard",
    title: "SRRV visa platform",
    pathLine: { from: "a save fails", to: "the change undoes itself" },
    summary:
      "The admin side of a visa management platform, with layered role-based access and optimistic updates.",
    where: "Freelance",
    start: "2026-06",
    end: "2026-07",
    stack: ["Next.js", "Supabase"],
    notes: ["Built for a client, who is not named."],
    homeOrder: 3,
    status: "published",
    visibility: "sanitized",
  },
  {
    ...lifesaver,
    slug: "teleconsultation",
    title: "Teleconsultation",
    pathLine: { from: "connection drops", to: "the call recovers" },
    summary: "Video consultations over WebRTC, with live doctor availability. Co-developed.",
    stack: ["WebRTC", "WebSocket", "Redis Pub/Sub", "Server-Sent Events"],
    notes: ["Co-developed.", ...lifesaver.notes],
  },
  {
    ...lifesaver,
    slug: "go-backend-standard",
    title: "Go backend standard",
    pathLine: { from: "an error anywhere", to: "one response shape, logged" },
    summary: "A layered architecture standard for the Go backend, and moving features onto it.",
    stack: ["Go", "Gin"],
  },
]);
