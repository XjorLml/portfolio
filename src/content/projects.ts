import { Project } from "./schema";

/** Side projects, newest first. */
export const projects = Project.array().parse([
  {
    name: "Duewise",
    kind: "personal",
    start: "2026-11",
    end: "2026-11",
    stack: ["C#", ".NET 10 MAUI", "SQLite", "xUnit", "GitHub Actions"],
    summary:
      "An offline bill and due-date tracker for Android. Built spec-first with AI assistance: acceptance criteria, decision records and tests first.",
    status: "published",
    visibility: "public",
    entries: [
      {
        tag: "added",
        text: "Bills, subscriptions and recurring payments, with a dashboard, calendar and data backup.",
      },
      {
        tag: "added",
        text: "Local reminder notifications with quick payment actions. It works fully without a connection.",
      },
      {
        tag: "added",
        text: "A layered MVVM design that keeps business logic apart from the UI and data layers, with versioned database migrations.",
      },
      {
        tag: "added",
        text: "Automated tests with xUnit, CI on GitHub Actions and a signed release pipeline for Android builds.",
      },
    ],
  },
  {
    name: "SRRV visa platform",
    kind: "freelance",
    start: "2026-06",
    end: "2026-07",
    stack: ["Next.js", "Supabase"],
    summary:
      "A visa management platform for applicants, admins and super admins, built for a client. SRRV is the Special Resident Retiree's Visa, a Philippine visa for retirees.",
    caseStudy: "srrv-admin-dashboard",
    status: "published",
    visibility: "sanitized",
    entries: [
      {
        tag: "added",
        text: "A central admin dashboard, which cut processing time.",
      },
      {
        tag: "added",
        text: "Admin modules: live KPI dashboards, split-view application review, document review with zoom and signed URLs, and payment analytics with CSV export.",
      },
      {
        tag: "added",
        text: "Optimistic updates for document status and plan toggles, rolled back automatically on failure.",
      },
      {
        tag: "security",
        text: "Layered role-based access: three-tier role resolution, route gating in middleware, and Server Action wrappers with structured error handling.",
      },
    ],
  },
  {
    name: "Inventory Management PWA",
    kind: "personal",
    start: "2026-05",
    end: "2026-05",
    stack: ["Next.js", "Supabase", "Gemini"],
    summary: "A Progressive Web App for household inventory.",
    status: "published",
    visibility: "public",
    entries: [
      {
        tag: "added",
        text: "Stock levels, low-stock alerts and auto-generated shopping lists.",
      },
      {
        tag: "added",
        text: 'A conversational assistant that streams answers from live inventory data, such as "what can I cook?" and "what should I buy?"',
      },
      {
        tag: "added",
        text: "Tests with Jest 30 and React Testing Library, plus a custom automated QA agent for reporting.",
      },
      {
        tag: "security",
        text: "Server-side authentication, with session refresh in middleware and role-based route protection.",
      },
    ],
  },
]);
