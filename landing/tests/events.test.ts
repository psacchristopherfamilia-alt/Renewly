import { describe, expect, it } from "vitest";
import { eventSchema } from "@/lib/events";
import { addDays, todayTci } from "@/components/Demo";

describe("landing events", () => {
  it("accepts only the five funnel events and cleans the detail", () => {
    expect(eventSchema.parse({ event: "cta_clicked", detail: "hero", locale: "en" })).toEqual({ event: "cta_clicked", detail: "hero", locale: "en" });
    expect(eventSchema.parse({ event: "whatsapp_clicked", detail: "A B!", locale: "fr" })).toEqual({ event: "whatsapp_clicked", detail: "", locale: "" });
    expect(eventSchema.safeParse({ event: "hero_cta" }).success).toBe(false);
  });
});

describe("demo dates", () => {
  it("counts from today in Turks and Caicos, not the browser's zone", () => {
    // 03:30 UTC on Dec 22 is still Dec 21 in Grand Turk (UTC-5).
    expect(todayTci(new Date("2026-12-22T03:30:00Z"))).toBe("2026-12-21");
    expect(addDays("2026-12-21", 11)).toBe("2027-01-01");
  });
});
