import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HubInsights as Insights } from "@/lib/dashboard/insights";
import { PILLAR_ACCENT } from "@/components/trainee/dashboard/progress";
import { HubEngagementChart } from "./HubEngagementChart";

export function HubInsights({ data }: { data: Insights }) {
  const summaries = [
    { title: "Registered trainees", value: data.registered, detail: `${data.assigned} with an active training plan`, note: "Manage trainee profiles and keep their learning paths up to date.", href: "/trainer/trainees", action: "Trainee directory" },
    { title: "Training Content", value: data.viewers, detail: `of ${data.registered} trainees have viewed content`, note: `${data.milestones} shared ${data.milestones === 1 ? "milestone" : "milestones"} · ${data.materials} ${data.materials === 1 ? "material" : "materials"}. Counts each trainee’s first module opening.`, href: "/trainer/plans", action: "Explore training content" },
    { title: "Awaiting verification", value: data.pendingReviews, detail: `${data.verified} verified milestones in current plans`, note: data.pendingReviews ? "Review trainee reflections and award their next milestone stamp." : "You’re up to date. New review requests will appear here.", href: "/trainer/queue", action: "Open verifications" },
  ];

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (data.completionPercent / 100) * circumference;

  return <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
    <div className="min-w-0 space-y-6">
      <nav aria-label="Trainer insights and tools" className="grid gap-4 sm:grid-cols-3">{summaries.map(item => <section key={item.title} aria-label={item.title} className="card-tactile card-tactile-interactive flex min-w-0 flex-col p-5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[.1em] text-beat-cocoa">{item.title}</h2>
        <p className="mt-3 font-serif text-4xl tabular-nums tracking-tight text-beat-ink">{item.value.toLocaleString("en-PH")}</p>
        <p className="mt-2 text-xs font-medium leading-relaxed text-beat-ink">{item.detail}</p>
        <p className="mb-5 mt-3 text-xs leading-relaxed text-beat-cocoa">{item.note}</p>
        <Link href={item.href} className="mt-auto inline-flex min-h-10 items-center justify-between gap-2 rounded-xl border border-beat-gold/35 bg-white/85 px-3.5 text-xs font-semibold text-beat-ink shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-sm">{item.action}<ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-beat-gold" /></Link>
      </section>)}</nav>
      <HubEngagementChart series={data.series} />
    </div>
    <aside aria-label="Training insights" className="card-tactile min-w-0 p-5">
      {/* Cohort Readiness Ring */}
      <div className="flex items-center gap-4 border-b border-beat-gold/20 pb-5">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
          <svg className="ring-svg h-full w-full" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r={radius} stroke="rgba(92, 29, 36, 0.09)" strokeWidth="8" fill="none" />
            <circle cx="48" cy="48" r={radius} className="ring-fill stroke-beat-gold" strokeWidth="8" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" fill="none" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-serif text-xl text-beat-ink tabular-nums">{data.completionPercent}%</span>
            <span className="text-[9px] font-semibold uppercase tracking-wider text-beat-muted">stamped</span>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-lg leading-tight text-beat-ink">Cohort readiness</h2>
          <p className="mt-1 text-xs leading-relaxed text-beat-cocoa">Assigned milestones verified across active trainee plans.</p>
        </div>
      </div>

      <h2 className="mt-5 text-[11px] font-semibold uppercase tracking-[.1em] text-beat-cocoa">Pillar mastery</h2>
      <ul className="mt-4 space-y-4">{data.pillars.map(pillar => {
        const percent = pillar.total ? Math.round(pillar.verified / pillar.total * 100) : 0;
        const accent = PILLAR_ACCENT[pillar.path] ?? "#C29B38";
        return <li key={pillar.path}>
          <div className="flex items-start justify-between gap-3 text-xs">
            <h3 className="flex min-w-0 items-center gap-1.5 font-semibold leading-relaxed text-beat-ink">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
              <span className="truncate">{pillar.title}</span>
            </h3>
            <span className="shrink-0 font-semibold tabular-nums text-beat-ink">{percent}%</span>
          </div>
          <div role="progressbar" aria-label={`${pillar.title} verified milestones`} aria-valuemin={0} aria-valuemax={pillar.total || 1} aria-valuenow={pillar.verified} aria-valuetext={`${pillar.verified} of ${pillar.total} milestones verified`} className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-beat-maroon/[.08]">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${percent}%`, backgroundColor: accent }} />
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-beat-muted">{pillar.verified}/{pillar.total} verified · {pillar.learners} {pillar.learners === 1 ? "trainee" : "trainees"}</p>
        </li>;
      })}</ul>

      <div className="mt-5 border-t border-beat-gold/20 pt-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[.1em] text-beat-cocoa">Needs attention</h2>
        <Link href="/trainer/queue" className="mt-2 flex min-h-10 items-center justify-between gap-3 rounded-xl px-2 py-2 text-xs font-medium text-beat-ink transition-colors hover:bg-white/80"><span>{data.pendingReviews} pending {data.pendingReviews === 1 ? "review" : "reviews"}</span><ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-beat-gold" /></Link>
        {data.pendingReviews > 0 && <p className="px-2 text-[11px] text-beat-muted">{data.oldestReviewDays ? `Oldest dated request: ${data.oldestReviewDays} days ago` : "Open the queue to review these requests."}</p>}
        <Link href="/trainer/trainees" className="mt-1 flex min-h-10 items-center justify-between gap-3 rounded-xl px-2 py-2 text-xs font-medium text-beat-ink transition-colors hover:bg-white/80"><span>{data.unassigned} without an active plan</span><ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-beat-gold" /></Link>
      </div>
      <p className="mt-4 border-t border-beat-gold/20 pt-3.5 text-[11px] leading-relaxed text-beat-muted">Archived progress and revoked stamps are excluded from current completion.</p>
    </aside>
  </div>;
}
