import { z } from "zod";

/** Los cinco eventos del embudo de la landing, con los nombres comunes a todos los productos SaaSify. */
export const EVENTS = ["landing_viewed", "cta_clicked", "demo_started", "demo_requested", "whatsapp_clicked"] as const;
export type LandingEvent = (typeof EVENTS)[number];

export const eventSchema = z.object({
  event: z.enum(EVENTS),
  // Un detalle raro no tumba el evento: se guarda vacío.
  detail: z
    .string()
    .optional()
    .transform((d) => (d && /^[a-z0-9_-]{0,40}$/.test(d) ? d : "")),
  locale: z
    .string()
    .optional()
    .transform((l) => (l === "en" || l === "es" ? l : "")),
});
export type EventInput = z.infer<typeof eventSchema>;
