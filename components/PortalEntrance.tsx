import Image from "next/image";
import Link from "next/link";
import { Award, BookOpen, ShieldCheck, Sparkles } from "lucide-react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { TraineeLookupForm } from "@/components/trainee/TraineeLookupForm";

export function PortalEntrance({ trainer = false }: { trainer?: boolean }) {
  const Icon = trainer ? ShieldCheck : BookOpen;
  const features = trainer
    ? [
        { title: "Training plans", description: "Build role-based paths and assign them to your team." },
        { title: "Milestone reviews", description: "Read trainee reflections and stamp official approvals." },
      ]
    : [
        { title: "Your assigned plan", description: "Follow the 5 development paths tailored to your role." },
        { title: "Your digital passport", description: "Collect verified gold stamps and track every milestone." },
      ];

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 lg:flex lg:items-center lg:py-10">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        {/* Layer 3: Floating Frosted Top Pill */}
        <header className="glass-chrome flex flex-wrap items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-beat-maroon text-beat-gold shadow-[0_4px_12px_rgba(92,29,36,0.24)]">
              <Icon aria-hidden="true" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-beat-ink">The Bistro Group</p>
              <p className="text-[10px] font-medium uppercase tracking-[.18em] text-beat-muted">BEAT · Growth Passport</p>
            </div>
          </div>

          <nav aria-label="Portal switcher" className="flex items-center gap-1 rounded-full border border-beat-gold/25 bg-white/75 p-1">
            <Link
              href="/trainee"
              aria-current={!trainer ? "page" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                !trainer
                  ? "bg-beat-maroon text-white shadow-[0_4px_12px_rgba(92,29,36,0.22)]"
                  : "text-beat-cocoa hover:text-beat-ink"
              }`}
            >
              Trainee
            </Link>
            <Link
              href="/trainer/login"
              aria-current={trainer ? "page" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                trainer
                  ? "bg-beat-maroon text-white shadow-[0_4px_12px_rgba(92,29,36,0.22)]"
                  : "text-beat-cocoa hover:text-beat-ink"
              }`}
            >
              Trainer
            </Link>
          </nav>
        </header>

        {/* Split Passport Cover + Frosted Glass Sign-In Surface */}
        <div className="overflow-hidden rounded-[26px] border border-white/80 shadow-[0_24px_60px_-12px_rgba(92,29,36,0.16),0_8px_20px_-6px_rgba(92,29,36,0.08)] lg:grid lg:grid-cols-[1.08fr_1fr]">
          {/* Left: Embossed Burgundy Leather Cover Panel */}
          <section className="passport-cover-page relative isolate overflow-hidden px-7 py-9 text-white sm:p-11 lg:flex lg:flex-col lg:justify-between lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-2xl border border-beat-gold/25"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-beat-gold/35 bg-black/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.18em] text-beat-gold-light">
                <Sparkles aria-hidden="true" className="h-3 w-3" />
                BEAT Program
              </span>
              <h1 className="mt-5 max-w-sm font-serif text-[clamp(30px,3.6vw,42px)] leading-[1.08] tracking-[-0.02em] text-[#FAF3E3]">
                {trainer ? (
                  <>Trainer <em className="italic text-beat-gold-light">Workspace.</em></>
                ) : (
                  <>Your Growth <em className="italic text-beat-gold-light">Passport.</em></>
                )}
              </h1>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF3E3]/80">
                {trainer
                  ? "Manage role-based training plans, review trainee reflections, and stamp official milestones."
                  : "View your training plan, record shift reflections, and collect trainer-verified stamps."}
              </p>
            </div>

            {/* Subtle Strobi welcome or Trainer crest */}
            <div className="relative mt-8 space-y-5 lg:mt-12">
              {features.map(({ title, description }) => (
                <div key={title} className="border-t border-beat-gold/20 pt-4">
                  <h2 className="text-sm font-semibold text-[#FAF3E3]">{title}</h2>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#FAF3E3]/70">{description}</p>
                </div>
              ))}

              {!trainer ? (
                <div className="flex items-center gap-3 rounded-2xl border border-beat-gold/25 bg-black/15 px-3.5 py-2.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F4] p-1 shadow-xs">
                    <Image
                      src="/Strobi-Wave.png"
                      alt="Strobi waving hello"
                      width={48}
                      height={48}
                      unoptimized
                      className="h-10 w-10 object-contain mix-blend-multiply"
                    />
                  </div>
                  <p className="text-xs leading-snug text-[#FAF3E3]/85">
                    <span className="font-semibold text-beat-gold-light">Strobi is ready!</span> Sign in to pick up where you left off.
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-2xl border border-beat-gold/25 bg-black/15 px-3.5 py-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-beat-gold/40 bg-beat-gold/15 text-beat-gold-light">
                    <Award aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <p className="text-xs leading-snug text-[#FAF3E3]/85">
                    <span className="font-semibold text-beat-gold-light">Authorized BEAT Trainers</span> — track cohorts &amp; issue official seals.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Right: Selective Frosted Glass Sign-In Form Panel */}
          <section aria-labelledby="signin-title" className="glass-chrome border-0 px-7 py-9 sm:p-11 lg:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-beat-gold-dark">
              {trainer ? "Trainer & admin access" : "Trainee access"}
            </p>
            <h2 id="signin-title" className="mt-2 font-serif text-3xl leading-tight tracking-tight text-beat-ink">
              Sign in
            </h2>
            <p className="mb-7 mt-2 text-sm leading-relaxed text-beat-cocoa">
              {trainer
                ? "Sign in with your trainer credentials to open your workspace."
                : "Enter the trainee code and email registered by your trainer."}
            </p>
            {trainer ? <AdminLoginForm /> : <TraineeLookupForm />}
            <div className="mt-8 border-t border-beat-gold/20 pt-5">
              <p className="text-xs leading-relaxed text-beat-muted">
                {trainer
                  ? "Need access? Contact your BEAT program administrator."
                  : "Can’t find your trainee code? Ask your trainer for your registered details."}
              </p>
            </div>
          </section>
        </div>

        <footer className="text-center text-xs text-beat-muted">
          BEAT Program · The Bistro Group
        </footer>
      </div>
    </main>
  );
}
