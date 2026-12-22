import { NextResponse, type NextRequest } from "next/server";
import { eventSchema } from "@/lib/events";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

// Límite en memoria por IP: 30 eventos por minuto. Basta para frenar abusos sin otra tabla.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 30;
const hits = new Map<string, { n: number; since: number }>();

function limited(ip: string, now = Date.now()): boolean {
  const h = hits.get(ip);
  if (!h || now - h.since > WINDOW_MS) {
    if (hits.size > 5000) hits.clear();
    hits.set(ip, { n: 1, since: now });
    return false;
  }
  h.n += 1;
  return h.n > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return new NextResponse(null, { status: 403 });

  const raw = await req.text();
  if (raw.length > 1_000) return new NextResponse(null, { status: 413 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return new NextResponse(null, { status: 429 });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const parsed = eventSchema.safeParse(json);
  if (!parsed.success) return new NextResponse(null, { status: 400 });

  const db = supabaseAdmin();
  if (db) {
    const { error } = await db.from("landing_events").insert(parsed.data);
    if (error) console.error("[events] insert failed", error.message);
  }
  // Medir nunca debe fallar para el visitante.
  return new NextResponse(null, { status: 204 });
}
