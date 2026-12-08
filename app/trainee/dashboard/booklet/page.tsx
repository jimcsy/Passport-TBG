import { redirect } from "next/navigation";
import { getTraineeSession } from "@/lib/auth/session";
import { getTraineePassportData } from "@/lib/db/repositories/trainee";
import { PassportBook } from "@/components/passport/PassportBook";

export default async function BookletPage() {
  const session = await getTraineeSession();
  if (!session) redirect("/trainee");
  const data = await getTraineePassportData(session.id);
  if (!data) redirect("/trainee");

  return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 py-2">
          <div><h1 className="font-serif text-[clamp(26px,3.2vw,36px)] leading-[1.12] tracking-[-0.02em] text-beat-ink">My passport</h1><p className="mt-2 text-sm text-beat-cocoa">Milestone stamps, trainer approvals, and reflections.</p></div>
          <div className="text-sm text-beat-ink"><p className="font-semibold">{data.trainee.fullName}</p><p className="mt-1 text-xs text-beat-muted">{data.stats.verifiedCount} of {data.stats.totalMilestones} milestones verified · {data.stats.overallPercent}% complete</p></div>
        </div>
        <PassportBook data={data} />
        <p className="pb-6 text-center text-xs text-beat-maroon/60">Select a stamp to open its module, materials, and review details.</p>
      </div>
  );
}
