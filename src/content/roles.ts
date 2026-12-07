import { Role } from "./schema";

/** Newest first. Employer work is sanitized: third parties are described generically. */
export const roles = Role.array().parse([
  {
    title: "Junior Full-Stack Developer",
    company: "Lifesaver Medicords",
    place: "Quezon City",
    about: "A healthcare platform.",
    start: "2025-08",
    stack: ["Next.js", "Go", "MySQL", "Redis", "AWS"],
    summary:
      "I lead technical decisions on my team, define feature requirements and plan our Scrum sprints.",
    resume: [
      "Lead technical decisions on my team, define feature requirements and plan our Scrum sprints.",
      "Co-developed teleconsultation over WebRTC: WebSocket signalling, a TURN relay, dropped-call recovery, and live doctor availability over Redis Pub/Sub and Server-Sent Events.",
      "Secured subscription billing on a payment provider's card vault. Payments and renewals are idempotent and enforced on the server.",
      "HIPAA-aligned access control, protection for secrets and patient data, rate limiting and dependency vulnerability management.",
      "Set a layered architecture standard for the Go backend and moved features onto it.",
      "Own the release process: zero-downtime deploys to AWS EC2, one-command rollback, and CI on GitHub Actions.",
      "Tests across the stack with Go's testing package, Vitest and Playwright, and the technical documentation.",
    ],
    status: "published",
    visibility: "sanitized",
    entries: [
      {
        tag: "added",
        text: "Teleconsultation over WebRTC, with WebSocket signalling and a TURN relay. Co-developed.",
        short: "Teleconsultation over WebRTC (co-developed)",
        featured: 1,
      },
      {
        tag: "added",
        text: "Dropped-call recovery, and live doctor availability over Redis Pub/Sub and Server-Sent Events. Co-developed.",
      },
      {
        tag: "added",
        text: "Integration with the national health insurer's primary-care programme.",
      },
      { tag: "added", text: "Digital prescriptions with QR verification." },
      { tag: "added", text: "Google and Apple sign-in." },
      {
        tag: "added",
        text: "Unit, integration and end-to-end tests across the stack, with Go's testing package, Vitest and Playwright.",
      },
      { tag: "added", text: "Continuous integration with GitHub Actions." },
      {
        tag: "added",
        text: "Technical documentation: system design, decision records, product requirements, and API integration guides for the mobile and admin teams.",
      },
      {
        tag: "changed",
        text: "A layered architecture standard for the Go backend, with consistent error handling and structured logging. I moved features onto it.",
      },
      {
        tag: "changed",
        text: "Zero-downtime deploys to AWS EC2, with one-command rollback. I own the release process.",
        short: "Zero-downtime deploys, one-command rollback",
        featured: 3,
      },
      { tag: "changed", text: "A smaller frontend bundle." },
      { tag: "changed", text: "Hardened background jobs." },
      { tag: "fixed", text: "Production timeouts.", short: "Production timeouts", featured: 4 },
      {
        tag: "security",
        text: "Subscription billing on a payment provider's card vault. Payments and renewals are idempotent and enforced on the server.",
        short: "Idempotent, server-enforced subscription billing",
        featured: 2,
      },
      {
        tag: "security",
        text: "HIPAA-aligned access control, with protection for secrets and patient data.",
      },
      { tag: "security", text: "Rate limiting and dependency vulnerability management." },
    ],
  },
  {
    title: "Intern and Part-Time .NET Developer",
    company: "Sunshine Multi Plus Corporation",
    place: "Quezon City",
    about: "A desktop ERP system.",
    start: "2024-12",
    end: "2025-08",
    stack: ["WinForms", "Go", "SQL Server", "Redis"],
    summary: "I worked through the full Scrum cycle, and mentored and onboarded new interns.",
    resume: [
      "Built Inventory, Sales and Purchasing modules for a desktop ERP system, and led the Dispatching module.",
      "Built a Canvass Sheet module for comparing supplier prices. Its cost computation generates purchase orders.",
      "Added multi-version quotation templates and real-time collaboration over WebSocket to Sales Quotation.",
      "Redesigned SQL Server views and stored procedures, and added Redis caching on high-frequency operations.",
      "Mentored and onboarded new interns.",
    ],
    status: "published",
    visibility: "sanitized",
    entries: [
      { tag: "added", text: "Inventory, Sales and Purchasing modules." },
      {
        tag: "added",
        text: "The Dispatching module, which I led. It streamlined dispatch and internal coordination.",
      },
      {
        tag: "added",
        text: "The Item Entry module, end to end: validation rules, auto-generated item codes and image upload.",
      },
      {
        tag: "added",
        text: "A Canvass Sheet module for comparing supplier prices, with order-quantity and price-validity checks. Its cost computation generates purchase orders.",
      },
      {
        tag: "added",
        text: "Multi-version quotation templates and real-time collaboration over WebSocket in the Sales Quotation module.",
      },
      {
        tag: "changed",
        text: "SQL Server views and stored procedures, redesigned for reliable queries and data integrity.",
      },
      {
        tag: "changed",
        text: "Backend services and REST APIs restructured around MVC, with database migrations.",
      },
      {
        tag: "changed",
        text: "Redis caching on high-frequency operations, to reduce database load.",
      },
    ],
  },
]);
