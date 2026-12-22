import type { LandingEvent } from "./events";

/** Envía un evento a /api/events sin frenar la página. Nunca lanza errores. */
export function track(event: LandingEvent, detail = "") {
  try {
    const locale = document.documentElement.lang === "en" ? "en" : document.documentElement.lang === "es" ? "es" : "";
    const body = JSON.stringify({ event, detail, locale });
    if (navigator.sendBeacon?.("/api/events", new Blob([body], { type: "application/json" }))) return;
    void fetch("/api/events", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
  } catch {
    // Medir nunca debe romper la página.
  }
}
