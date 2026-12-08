"use client";

import Image from "next/image";
import { useState } from "react";
import { STROBI_MASCOT_MAP } from "@/lib/constants/mascots";

export function StrobiBanner({ path = "ONBOARDING" }: { path?: string }) {
  const mascot = STROBI_MASCOT_MAP[path] ?? STROBI_MASCOT_MAP.ONBOARDING;
  const [expanded, setExpanded] = useState(true);
  return (
    <aside aria-label="Strobi learning guide" className="card-tactile flex items-center gap-4 p-4 sm:gap-6 sm:p-6" style={{ borderColor: `${mascot.accentColor}55` }}>
      <Image src={mascot.imagePath} alt={mascot.variantTitle} width={112} height={112} className="h-20 w-20 shrink-0 object-contain mix-blend-multiply sm:h-28 sm:w-28" priority />
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[.1em] text-beat-muted">Your learning guide</p>
        <h2 className="mt-1 font-serif text-xl text-beat-ink">{mascot.variantTitle}</h2>
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)} className="mt-2 rounded-xl border border-beat-gold/30 bg-white/90 p-3 text-left text-sm leading-relaxed text-beat-cocoa shadow-2xs transition-colors hover:bg-white">
          {expanded ? mascot.quote : "Show Strobi’s tip"}
        </button>
      </div>
    </aside>
  );
}
