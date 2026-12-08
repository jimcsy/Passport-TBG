import { getHubInsightsAction } from "@/lib/actions/dashboard";
import { HubInsights } from "@/components/admin/HubInsights";

export const dynamic = "force-dynamic";

export default async function TrainerHubPage() {
  const data = await getHubInsightsAction();
  return <div className="space-y-6">
    <header>
      <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-beat-gold-dark">BEAT Workspace</p>
      <h1 className="mt-1 font-serif text-[clamp(26px,3.2vw,36px)] leading-[1.12] tracking-[-0.02em] text-beat-ink">
        Trainer hub, <em className="italic text-beat-maroon">in full view.</em>
      </h1>
      <p className="mt-1.5 text-sm text-beat-cocoa">Follow cohort progress and keep your trainees moving forward.</p>
    </header>
    <HubInsights data={data} />
  </div>;
}
