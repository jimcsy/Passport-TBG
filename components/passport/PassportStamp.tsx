"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { PassportStampSVG } from "./PassportStampSVG";
import { StampMetadata } from "./StampDetailTooltip";
import type { EnrichedMilestone } from "@/lib/db/repositories/trainee";

export function PassportStamp({ milestone }: { milestone: EnrichedMilestone }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const verified = milestone.status === "VERIFIED";
  const inReview = milestone.status === "READY_FOR_REVIEW";
  return (
    <div className="relative flex flex-col items-center gap-1.5 text-center" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link href={`/trainee/dashboard/modules/${milestone.id}`} aria-label={`${milestone.title}: ${verified ? "verified and stamped" : inReview ? "in review" : milestone.status === "LOCKED" ? "locked" : "incomplete"}, open module`}
        aria-describedby={open ? id : undefined}
        onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}
        className="group flex flex-col items-center gap-1 rounded-2xl p-2 transition-all hover:-translate-y-0.5 hover:bg-beat-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-beat-gold">
        <PassportStampSVG design={milestone.stampDesign} path={milestone.path} verified={verified} className="h-16 w-16 transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20" />
        <span className="rounded-full bg-beat-maroon/[.06] px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-beat-maroon">{milestone.code}</span>
      </Link>
      <span className="max-w-32 break-words text-[11px] font-semibold leading-snug text-beat-ink">{milestone.title}</span>
      {/* This informational overlay must not intercept taps on the module link. */}
      {open && (
        <div id={id} role="tooltip" className="glass-popover pointer-events-none fixed bottom-4 left-4 right-4 z-50 rounded-2xl p-4 text-left text-xs text-beat-ink md:absolute md:bottom-auto md:left-auto md:right-auto md:top-14 md:w-56">
          <StampMetadata milestone={milestone} />
        </div>
      )}
    </div>
  );
}
