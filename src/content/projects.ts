import { Project } from "./schema";

/**
 * Projects, newest first. Each one is a preview card on the page.
 *
 * A link without a `url` is a reminder, not a link: it shows as a dashed
 * "link needed" pill in development and is left out of the published site.
 * Path lines are drafts written from the descriptions. Each has to be
 * literally true, so correct or remove any that isn't.
 */
export const projects = Project.array().parse([
  {
    name: "Duewise",
    kind: "personal",
    start: "2026-11",
    end: "2026-11",
    stack: ["C#", ".NET 10 MAUI", "SQLite", "xUnit", "GitHub Actions"],
    summary: "An offline bill and due-date tracker for Android.",
    pathLine: { from: "no signal", to: "the reminder still fires", word: "pon" },
    description:
      "Duewise tracks bills, subscriptions and recurring payments, with a dashboard, a calendar and data backup. It sends local reminders with quick payment actions, and it works fully without a connection.",
    // Download goes to the newest release, where the signed APK is attached.
    links: [
      { label: "Repository", url: "https://github.com/XjorLml/Duewise" },
      { label: "Download", url: "https://github.com/XjorLml/Duewise/releases/latest" },
    ],
    built: [
      "A layered MVVM design that keeps business logic apart from the UI and data layers.",
      "Versioned database migrations.",
      "Automated tests with xUnit, CI on GitHub Actions and a signed release pipeline for Android builds.",
      "Built spec-first with AI assistance: acceptance criteria, decision records and tests first.",
    ],
    resume:
      "An offline bill and due-date tracker for Android in C# and .NET 10 MAUI. Layered MVVM, versioned migrations, xUnit tests and a signed release pipeline.",
    status: "published",
    visibility: "public",
  },
  {
    name: "SRRV visa platform",
    kind: "freelance",
    start: "2026-06",
    end: "2026-07",
    stack: ["Next.js", "Supabase"],
    summary: "A visa management platform, built for a client.",
    pathLine: { from: "a save fails", to: "the change undoes itself", word: "shu" },
    description:
      "The platform serves applicants, admins and super admins. SRRV is the Special Resident Retiree's Visa, a Philippine visa for retirees. Its admin side has live KPI dashboards, split-view application review, document review with zoom and signed URLs, and payment analytics with CSV export. The central admin dashboard cut processing time.",
    // The client agreed to the link (docs/brief.md, section 35). The words above stay general.
    links: [{ label: "Live site", url: "https://retirewellsrrv.com/" }],
    built: [
      "Layered role-based access: three-tier role resolution, route gating in middleware, and Server Action wrappers with structured error handling.",
      "Optimistic updates for document status and plan toggles, rolled back automatically on failure.",
    ],
    resume:
      "A visa management platform in Next.js and Supabase. Layered role-based access, admin dashboards, and optimistic updates that roll back on failure.",
    caseStudy: "srrv-admin-dashboard",
    status: "published",
    visibility: "sanitized",
  },
  {
    name: "Inventory Management PWA",
    kind: "personal",
    start: "2026-05",
    end: "2026-05",
    stack: ["Next.js", "Supabase", "Gemini"],
    summary: "A Progressive Web App for household inventory.",
    pathLine: { from: "stock runs low", to: "it's on the list", word: "kachi" },
    description:
      'It tracks stock levels, alerts you when something runs low and generates the shopping list. A conversational assistant streams answers from your live inventory data, such as "what can I cook?" and "what should I buy?"',
    // The demo opens on a Google sign-in, so the label says so.
    links: [
      { label: "Repository", url: "https://github.com/XjorLml/Inventory" },
      { label: "Live demo (sign-in needed)", url: "https://inventory.xjor.dev/" },
    ],
    built: [
      "Server-side authentication, with session refresh in middleware and role-based route protection.",
      "Tests with Jest 30 and React Testing Library, plus a custom automated QA agent for reporting.",
    ],
    resume:
      "A household inventory app in Next.js and Supabase, with a conversational assistant that streams answers from live inventory data.",
    status: "published",
    visibility: "public",
  },
]);
