import { CaseStudy } from "./schema";

/** Case-study metadata. The MDX bodies come in the case-studies milestone, keyed by slug. */
export const caseStudies = CaseStudy.array().parse([
  {
    slug: "subscription-billing",
    title: "Subscription billing",
    pathLine: { from: "payment retried", to: "charged once" },
    summary:
      "Renewals on a payment provider's card vault that are idempotent and enforced on the server.",
    homeOrder: 1,
    status: "published",
    visibility: "sanitized",
  },
  {
    slug: "release-process",
    title: "Release process",
    pathLine: { from: "bad deploy", to: "one-command rollback" },
    summary: "Zero-downtime deploys to AWS EC2, with CI on every change.",
    homeOrder: 2,
    status: "published",
    visibility: "sanitized",
  },
  {
    slug: "srrv-admin-dashboard",
    title: "SRRV visa platform",
    pathLine: { from: "a save fails", to: "the change undoes itself" },
    summary:
      "The admin side of a visa management platform, with layered role-based access and optimistic updates.",
    homeOrder: 3,
    status: "published",
    visibility: "sanitized",
  },
  {
    slug: "teleconsultation",
    title: "Teleconsultation",
    pathLine: { from: "connection drops", to: "the call recovers" },
    summary: "Video consultations over WebRTC with live doctor availability. Co-developed.",
    status: "published",
    visibility: "sanitized",
  },
  {
    slug: "go-backend-standard",
    title: "Go backend standard",
    pathLine: { from: "an error anywhere", to: "one response shape, logged" },
    summary: "A layered architecture standard for the Go backend, and moving features onto it.",
    status: "published",
    visibility: "sanitized",
  },
]);
