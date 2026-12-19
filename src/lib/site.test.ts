import { afterEach, describe, expect, it, vi } from "vitest";
import { formatDay, formatMonth, formatPeriod, formatYears, getSiteUrl } from "./site";

describe("getSiteUrl", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("uses SITE_URL, without a closing slash", () => {
    vi.stubEnv("SITE_URL", "https://example.com/");
    expect(getSiteUrl()).toBe("https://example.com");
  });

  it("falls back to the address Vercel gives the project", () => {
    vi.stubEnv("SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "example.vercel.app");
    expect(getSiteUrl()).toBe("https://example.vercel.app");
  });

  it("is this computer when neither is set", () => {
    vi.stubEnv("SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(getSiteUrl()).toBe("http://localhost:3000");
  });
});

describe("dates", () => {
  it("writes a month", () => {
    expect(formatMonth("2025-08")).toBe("Aug 2025");
    expect(formatMonth("2026-12")).toBe("Dec 2026");
  });

  it("writes a period", () => {
    expect(formatPeriod("2025-08")).toBe("Aug 2025 – now");
    expect(formatPeriod("2025-08", undefined, "present")).toBe("Aug 2025 – present");
    expect(formatPeriod("2024-12", "2025-08")).toBe("Dec 2024 – Aug 2025");
    expect(formatPeriod("2026-06", "2026-07")).toBe("Jun – Jul 2026");
    expect(formatPeriod("2026-11", "2026-11")).toBe("Nov 2026");
  });

  it("writes a span of years", () => {
    expect(formatYears("2023-04", "2025-06")).toBe("2023 – 2025");
    expect(formatYears("2026-01", "2026-11")).toBe("2026");
  });

  it("writes a day in Manila time", () => {
    expect(formatDay("2026-12-04T03:00:00.000Z")).toBe("4 Dec 2026");
    // 20:00 UTC is already the next day in Manila.
    expect(formatDay("2026-12-04T20:00:00.000Z")).toBe("5 Dec 2026");
    expect(formatDay("not a date")).toBe("");
  });
});
