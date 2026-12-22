"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** Anota la visita a la landing una vez por carga de página. */
export function PageView({ lang }: { lang: string }) {
  useEffect(() => {
    track("landing_viewed", lang);
  }, [lang]);
  return null;
}
