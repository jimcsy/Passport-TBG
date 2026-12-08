"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { TraineePassportViewData } from "@/lib/db/repositories/trainee";
import { STROBI_MASCOT_MAP } from "@/lib/constants/mascots";
import { useOpenStrobiChat } from "../strobi/StrobiChatHost";
import type { LocatedMilestone } from "./progress";

function message(percent: number, next: LocatedMilestone | undefined, hasPlan: boolean) {
  if (!hasPlan) return "Your trainer hasn't assigned a training plan yet. Once they do, your paths and modules will show up here.";
  if (percent === 100) return "Every milestone is verified. Your Growth Passport is complete. Amazing work!";
  if (!next) return `You're ${percent}% down the track. Keep going!`;
  const title = `“${next.milestone.title}”`;
  const remaining = next.path.total - next.path.verified;
  const lead = percent === 0 ? "Welcome aboard! Your first stop is" : `You're ${percent}% down the track.`;
  if (next.milestone.status === "READY_FOR_REVIEW") return `${lead} ${title} is with your trainer for review. Nice one!`;
  if (next.milestone.status === "LOCKED") return `${lead} ${percent === 0 ? title : `${title} is up next`} in ${next.path.title}. Let's go!`;
  return `${lead} ${remaining} more ${remaining === 1 ? "module" : "modules"} in ${next.path.title}, and ${title} is ready for your evidence. Let's go!`;
}

export function DashboardHero({ data, next, counts }: {
  data: TraineePassportViewData;
  next?: LocatedMilestone;
  counts: { verified: number; review: number; progress: number; total: number };
}) {
  const openChat = useOpenStrobiChat();
  const mascot = STROBI_MASCOT_MAP[next?.path.path ?? "ONBOARDING"] ?? STROBI_MASCOT_MAP.ONBOARDING;
  const firstName = data.trainee.fullName.trim().split(/\s+/)[0] || data.trainee.fullName;
  const today = new Intl.DateTimeFormat("en-PH", { weekday: "long", month: "long", day: "numeric", timeZone: "Asia/Manila" }).format(new Date());
  const stats = [
    { label: "Verified", value: counts.verified, suffix: `/ ${counts.total}`, dot: "#C29B38" },
    { label: "In review", value: counts.review, dot: "#E5A93C" },
    { label: "In progress", value: counts.progress, dot: "#5C1D24" },
  ];

  return (
    <section aria-labelledby="welcome-title" className="cq-hero card-tactile relative isolate overflow-hidden p-5 sm:p-6 lg:p-7">
      {/* Subtle warm editorial light arc + passport seal watermark behind Strobi */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(229,169,60,0.22)_0%,rgba(244,234,215,0.45)_48%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-6 -z-10 h-44 w-44 rounded-full border border-dashed border-beat-gold/25"
      />

      <div className="flex flex-col gap-5">
        {/* Upper row: Greeting + Speech Bubble on left, Waving Strobi stage on right */}
        <div className="flex items-center justify-between gap-4 sm:gap-6">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p suppressHydrationWarning className="text-[11px] font-semibold uppercase tracking-[.1em] text-beat-muted">
                  {today}
                </p>
                <h1 id="welcome-title" className="mt-1 font-serif text-[clamp(26px,3.2vw,38px)] leading-[1.1] tracking-[-0.02em] text-beat-ink">
                  Welcome back, <em className="italic text-beat-maroon">{firstName}</em>
                </h1>
              </div>

              {/* Compact waving Strobi when card container < 500px */}
              <div className="cq-hero-mascot-inline shrink-0">
                <Image
                  src="/Strobi-Wave.png"
                  alt="Strobi waving hello"
                  width={64}
                  height={64}
                  unoptimized
                  priority
                  className="h-14 w-14 object-contain mix-blend-multiply"
                />
              </div>
            </div>

            {/* Tactile speech bubble */}
            <div className="relative mt-4 rounded-2xl border border-beat-gold/30 bg-white/95 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_20px_rgba(92,29,36,0.06)]">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-beat-gold-dark">
                Strobi says · {mascot.category}
              </p>
              <p className="mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-beat-cocoa">
                {message(data.stats.overallPercent, next, !!data.plan)}
              </p>
              <button
                type="button"
                onClick={openChat}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-beat-gold/35 bg-beat-gold/15 px-3 py-1.5 text-xs font-semibold text-beat-maroon transition-all hover:-translate-y-0.5 hover:bg-beat-gold/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beat-gold"
              >
                <MessageCircle aria-hidden="true" className="h-3.5 w-3.5 text-beat-gold-dark" />
                Ask Strobi anything
              </button>
              {/* Speech pointer beak pointing toward waving Strobi */}
              <span
                aria-hidden="true"
                className="cq-hero-beak absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 border-r border-t border-beat-gold/30 bg-white"
              />
            </div>
          </div>

          {/* Waving Strobi hero stage when card container >= 500px */}
          <div className="cq-hero-mascot-side shrink-0 flex-col items-center justify-center self-center pr-1 lg:pr-2">
            <Image
              src="/Strobi-Wave.png"
              alt="Strobi waving hello"
              width={200}
              height={200}
              unoptimized
              priority
              className="h-36 w-36 md:h-40 md:w-40 xl:h-44 xl:w-44 object-contain mix-blend-multiply transition-transform duration-300 hover:-translate-y-1 hover:rotate-1 motion-reduce:transform-none"
            />
          </div>
        </div>

        {/* Bottom stats strip: balanced tactile metric pills */}
        <dl className="grid grid-cols-3 gap-2.5 sm:gap-3 border-t border-beat-gold/20 pt-4">
          {stats.map(stat => (
            <div key={stat.label} className="rounded-xl border border-beat-gold/20 bg-white/75 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              <dt className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-beat-muted truncate">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: stat.dot }} />
                <span className="truncate">{stat.label}</span>
              </dt>
              <dd className="mt-0.5 font-serif text-xl sm:text-2xl leading-tight tabular-nums text-beat-ink">
                {stat.value}
                {stat.suffix && (
                  <span className="ml-0.5 sm:ml-1 font-sans text-[11px] sm:text-xs font-medium text-beat-muted">{stat.suffix}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
