"use client";

import type { LandingEvent } from "@/lib/events";
import { track } from "@/lib/track";

/** Enlace que anota un evento del embudo antes de navegar. */
export function TrackLink({
  event,
  detail,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { event: LandingEvent; detail?: string }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        track(event, detail);
        props.onClick?.(e);
      }}
    />
  );
}
