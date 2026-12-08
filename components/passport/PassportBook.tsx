"use client";

import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useEffect, useMemo, useRef, useState } from "react";
import { Award, BookOpen, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import type { TraineePassportViewData } from "@/lib/db/repositories/trainee";
import { buildDynamicPassportPages, type PassportBookPage } from "@/lib/passport/book";
import { PILLAR_ACCENT } from "@/components/trainee/dashboard/progress";
import { PassportStamp } from "./PassportStamp";
import { MobilePassportSlider } from "./MobilePassportSlider";
import { PathMascot } from "./PathMascot";
import { ExemptStampPage } from "./ExemptStampPage";
import { NotesEndorsementsPage } from "./NotesEndorsementsPage";

function BookPage({
  page,
  data,
}: {
  page: PassportBookPage;
  data: TraineePassportViewData;
}) {
  if (!page) {
    return <article className="passport-page flex min-h-[480px] flex-col p-5 sm:p-8" />;
  }

  const initials = data.trainee.fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const mrzName = data.trainee.fullName.toUpperCase().replace(/[^A-Z]+/g, "<").slice(0, 22);
  const pathAccent = page.path?.path ? (PILLAR_ACCENT[page.path.path] ?? "#C29B38") : "#C29B38";

  return (
    <article
      className={`passport-page relative flex min-h-[480px] flex-col p-5 sm:p-8 ${
        page.kind === "cover" ? "passport-cover-page text-beat-gold" : "text-beat-ink"
      }`}
      aria-label={`Page ${page.number}`}
    >
      {page.kind === "cover" ? (
        <div className="relative flex flex-1 flex-col items-center justify-center rounded-xl border border-beat-gold/55 px-5 py-10 text-center shadow-[inset_0_0_0_4px_rgba(66,18,24,0.6),inset_0_0_0_5px_rgba(194,155,56,0.28)]">
          {/* Embossed gold-foil crest medallion */}
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-beat-gold/50 bg-beat-gold/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_24px_rgba(0,0,0,0.25)]">
            <Award className="h-10 w-10 text-beat-gold-light" />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[.32em] text-beat-gold-light/85">
            The Bistro Group
          </p>
          <h3 className="mt-4 font-serif text-3xl leading-[1.08] tracking-tight text-[#F6E4B0] sm:text-4xl">
            Growth<br />
            <em className="italic">Passport</em>
          </h3>
          <div className="my-6 flex items-center gap-3">
            <span className="h-px w-10 bg-beat-gold/50" />
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-beat-gold-light/80" />
            <span className="h-px w-10 bg-beat-gold/50" />
          </div>
          <p className="text-xs tracking-wide text-[#F6E4B0]/80">Your journey. Your milestones.</p>
          <p className="mt-8 rounded-full border border-beat-gold/35 bg-black/15 px-3.5 py-1 text-[9px] font-semibold uppercase tracking-[.22em] text-beat-gold-light">
            BEAT Development Program
          </p>
        </div>
      ) : page.kind === "profile" ? (
        <div className="flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-3 border-b border-beat-gold/30 pb-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-beat-gold-dark">
                Official Passport Holder
              </p>
              <h3 className="mt-1.5 font-serif text-2xl leading-tight text-beat-ink">
                {data.trainee.fullName}
              </h3>
              <p className="mt-0.5 text-xs text-beat-cocoa">
                {data.trainee.position || data.trainee.jobRole || "BEAT Trainee"}
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-beat-gold/40 bg-beat-maroon font-serif text-base text-beat-gold-light shadow-[0_6px_16px_rgba(92,29,36,0.2)]">
              {initials}
            </span>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 text-xs">
            {[
              ["Employee ID", data.trainee.traineeCode, true],
              ["Cohort Batch", data.trainee.cohortBatch, false],
              ["Department", data.trainee.department || "Not specified", false],
              ["Brand", data.trainee.restaurantBrand, false],
              ["Branch", data.trainee.branchLocation, false],
              ["Verified", `${data.stats.verifiedCount} / ${data.stats.totalMilestones} (${data.stats.overallPercent}%)`, false],
            ].map(([label, value, mono]) => (
              <div key={String(label)} className="border-b border-beat-gold/20 pb-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-beat-muted">{label}</dt>
                <dd className={`mt-0.5 break-words font-semibold text-beat-ink ${mono ? "font-mono" : ""}`}>{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-xs leading-relaxed text-beat-cocoa">
            Personalized BEAT development paths. Each official gold seal records a trainer-verified milestone in your career journey.
          </p>

          {/* Subtle passport machine-readable zone (MRZ) motif */}
          <div aria-hidden="true" className="mt-auto pt-4 font-mono text-[9px] tracking-[.18em] text-beat-muted/65 select-none">
            <p className="truncate">P&lt;TBG&lt;&lt;{mrzName}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
            <p className="truncate">{data.trainee.traineeCode}&lt;&lt;BEAT&lt;{data.stats.overallPercent}PCT&lt;&lt;&lt;&lt;&lt;&lt;</p>
          </div>
        </div>
      ) : page.kind === "exempt_stamp" ? (
        <ExemptStampPage path={page.path} roleName={data.trainee.jobRole} />
      ) : page.kind === "notes_endorsements" ? (
        <NotesEndorsementsPage
          archivedMilestones={page.archivedMilestones || data.archivedMilestones}
          pageNumber={page.number}
        />
      ) : (
        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.16em]" style={{ color: pathAccent }}>
              <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: pathAccent }} />
              Development path {String(page.track || 1).padStart(2, "0")}
            </p>
            {page.path && (
              <span className="rounded-full border border-beat-gold/30 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-beat-cocoa">
                {page.path.verified}/{page.path.total}
              </span>
            )}
          </div>
          <h3 className="mt-1.5 font-serif text-xl leading-snug text-beat-ink sm:text-2xl">{page.path?.title}</h3>
          <div className="my-3.5 h-px bg-gradient-to-r from-beat-gold/50 via-beat-gold/25 to-transparent" />
          {page.kind === "path" ? (
            <div className="flex flex-1 flex-col">
              <PathMascot path={page.path?.path} />
              <p className="text-sm leading-relaxed text-beat-cocoa">{page.path?.description}</p>
              {page.path && (
                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-beat-ink">
                    <span>{page.path.verified} / {page.path.total} milestones stamped</span>
                    <span className="tabular-nums" style={{ color: pathAccent }}>{page.path.percent}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-beat-maroon/[.08]">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${page.path.percent}%`, backgroundColor: pathAccent }} />
                  </div>
                  <p className="mt-3 text-[11px] leading-relaxed text-beat-muted">
                    Practice with purpose. Reflect on your learning, then request your trainer’s verification from the dashboard.
                  </p>
                </div>
              )}
            </div>
          ) : page.milestones.length ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 pt-2">
              {page.milestones.map((m) => (
                <PassportStamp
                  key={m.id}
                  milestone={m}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-dashed border-beat-gold/40 bg-beat-parchment/50 p-5 text-xs leading-relaxed text-beat-cocoa">
              Space for future competencies in this development path.
            </div>
          )}
        </div>
      )}
      <footer className={`mt-6 flex justify-between border-t pt-3 text-[9px] font-semibold uppercase tracking-[.16em] ${page.kind === "cover" ? "border-beat-gold/30 text-beat-gold-light/70" : "border-beat-gold/25 text-beat-muted"}`}>
        <span>BEAT · Growth Passport</span>
        <span className="font-mono">{String(page.number).padStart(2, "0")}</span>
      </footer>
    </article>
  );
}

export function PassportBook({ data }: { data: TraineePassportViewData }) {
  const desktop = useMediaQuery("(min-width: 768px)");
  const paths = data.paths;

  const pages = useMemo(
    () =>
      buildDynamicPassportPages(paths, {
        roleName: data.trainee.jobRole,
        archivedMilestones: data.archivedMilestones,
      }),
    [paths, data.trainee.jobRole, data.archivedMilestones]
  );

  const totalSpreads = Math.max(1, Math.ceil(pages.length / 2));

  // Compute page spread offsets for each path dynamically
  const pathSpreadMap = useMemo(() => {
    const map = new Map<string, number>();
    data.paths.forEach((p) => {
      const pageIndex = pages.findIndex(
        (page) => (page.kind === "path" || page.kind === "exempt_stamp") && page.path?.path === p.path
      );
      if (pageIndex !== -1) {
        map.set(p.path, Math.floor(pageIndex / 2));
      }
    });
    return map;
  }, [data.paths, pages]);

  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState<{ from: number; to: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const turnLock = useRef(false);

  useEffect(() => () => { clearTimeout(timer.current); }, []);

  function goTo(next: number) {

    if (turnLock.current || next === spread || next < 0 || next >= totalSpreads)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(next - spread) > 1) {
      setSpread(next);
      return;
    }
    turnLock.current = true;
    setTurn({ from: spread, to: next });
    setSpread(next);
    timer.current = setTimeout(() => {
      setTurn(null);
      turnLock.current = false;
    }, 620);
  }

  const forward = turn ? turn.to > turn.from : true;

  // Determine which path is active on current spread
  const leftPage = pages[spread * 2];
  const rightPage = pages[spread * 2 + 1];
  const activePathOnSpread = leftPage?.path?.path || rightPage?.path?.path;

  return (
    <div className="space-y-5">
      <section
        aria-label="Digital passport reader"
        tabIndex={0}
        onKeyDown={(e) => {
          if (!desktop || e.target !== e.currentTarget) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(spread + 1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(spread - 1);
          }
        }}
        className="card-tactile p-4 text-beat-ink sm:p-7 lg:p-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-beat-gold/30 bg-white/85 px-3 py-1 text-xs font-semibold text-beat-ink shadow-2xs">
            <BookOpen className="h-3.5 w-3.5 text-beat-gold" />
            {pages.length}-page growth passport
          </span>
          <span className="text-xs text-beat-muted">
            {desktop ? "Use arrow keys or navigation controls to flip through pages" : "Swipe left or right to turn pages. Tap a stamp to open its module."}
          </span>
        </div>

        {/* Dynamic Path Navigation */}
        {desktop && <nav aria-label="Jump to development path" className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!!turn}
            onClick={() => goTo(0)}
            className={`rounded-full border px-3.5 py-2 text-xs font-semibold cursor-pointer disabled:opacity-40 transition-all ${
              spread === 0
                ? "border-beat-maroon bg-beat-maroon text-white shadow-[0_6px_16px_rgba(92,29,36,0.22)]"
                : "border-beat-gold/30 bg-white/80 text-beat-cocoa hover:-translate-y-0.5 hover:border-beat-gold hover:bg-white hover:text-beat-ink"
            }`}
          >
            Passport Holder
          </button>

          {data.paths.map((path) => {
            const targetSpread = pathSpreadMap.get(path.path) ?? 1;
            const isSelected = activePathOnSpread === path.path;
            const isExempt = path.total === 0;
            const accent = PILLAR_ACCENT[path.path] ?? "#C29B38";

            return (
              <button
                type="button"
                key={path.path}
                disabled={!!turn}
                onClick={() => goTo(targetSpread)}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold cursor-pointer disabled:opacity-40 transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? "border-beat-maroon bg-beat-maroon text-white shadow-[0_6px_16px_rgba(92,29,36,0.22)]"
                    : "border-beat-gold/30 bg-white/80 text-beat-cocoa hover:-translate-y-0.5 hover:border-beat-gold hover:bg-white hover:text-beat-ink"
                }`}
              >
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: isSelected ? "#D8B452" : accent }} />
                <span>{path.title}</span>
                {isExempt && (
                  <span
                    className={`font-mono text-[9px] px-1.5 py-0.2 rounded-full uppercase ${
                      isSelected ? "bg-white/20 text-white" : "bg-beat-gold/20 text-beat-maroon"
                    }`}
                  >
                    Exempt
                  </span>
                )}
              </button>
            );
          })}

          {data.archivedMilestones?.length > 0 && (
            <button
              type="button"
              disabled={!!turn}
              onClick={() => goTo(totalSpreads - 1)}
              className={`rounded-full border px-3.5 py-2 text-xs font-semibold cursor-pointer disabled:opacity-40 transition-all ${
                spread === totalSpreads - 1
                  ? "border-beat-maroon bg-beat-maroon text-white shadow-[0_6px_16px_rgba(92,29,36,0.22)]"
                  : "border-beat-gold/30 bg-white/80 text-beat-cocoa hover:-translate-y-0.5 hover:border-beat-gold hover:bg-white hover:text-beat-ink"
              }`}
            >
              Endorsements
            </button>
          )}
        </nav>}

        {!desktop && <MobilePassportSlider pages={pages} renderPage={page => <BookPage page={page} data={data} />} />}
        {desktop && <>
        {/* 3D Flip-Book Spreads Container */}
        <div className="pb-6 pt-1">
          <div className="passport-spread relative grid min-w-0 grid-cols-2 overflow-hidden rounded-2xl">
            <BookPage
              page={pages[spread * 2]}
              data={data}
            />
            <BookPage
              page={pages[spread * 2 + 1]}
              data={data}
            />
            {turn && (
              <>
                <div
                  aria-hidden="true"
                  ref={(element) => element?.setAttribute("inert", "")}
                  className={`passport-static-leaf absolute inset-y-0 w-1/2 ${
                    forward ? "left-0" : "right-0"
                  }`}
                >
                  <BookPage page={pages[turn.from * 2 + (forward ? 0 : 1)]} data={data} />
                </div>
                <div
                  aria-hidden="true"
                  ref={(element) => element?.setAttribute("inert", "")}
                  className={`passport-turn absolute inset-y-0 w-1/2 ${
                    forward ? "passport-turn-forward right-0" : "passport-turn-backward left-0"
                  }`}
                >
                  <div className="passport-face">
                    <BookPage page={pages[turn.from * 2 + (forward ? 1 : 0)]} data={data} />
                  </div>
                  <div className="passport-face passport-face-back">
                    <BookPage page={pages[turn.to * 2 + (forward ? 0 : 1)]} data={data} />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>



        {/* Spread Navigation Controls */}
        <nav aria-label="Passport pages" className="glass-popover mx-auto flex max-w-lg flex-wrap items-center justify-between gap-3 rounded-full px-2.5 py-2">
          <button
            type="button"
            disabled={spread === 0 || !!turn}
            onClick={() => goTo(spread - 1)}
            className="inline-flex min-h-9 items-center gap-1 rounded-full border border-beat-gold/35 bg-white/90 px-4 text-xs font-semibold text-beat-ink disabled:opacity-40 cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <label className="flex items-center gap-2 text-xs">
            <span className="sr-only">Jump to spread</span>
            <select
              value={spread}
              disabled={!!turn}
              onChange={(e) => goTo(Number(e.target.value))}
              className="rounded-full border border-beat-gold/30 bg-white/90 px-3 py-1.5 text-xs font-semibold text-beat-ink cursor-pointer"
            >
              {Array.from({ length: totalSpreads }, (_, index) => (
                <option key={index} value={index}>
                  Pages {index * 2 + 1}–{index * 2 + 2} of {pages.length}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            disabled={spread >= totalSpreads - 1 || !!turn}
            onClick={() => goTo(spread + 1)}
            className="inline-flex min-h-9 items-center gap-1 rounded-full bg-beat-maroon px-4 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(92,29,36,0.22)] disabled:opacity-40 cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-beat-maroon-dark"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>

        <p className="sr-only" aria-live="polite">
          Pages {spread * 2 + 1} and {spread * 2 + 2} of {pages.length}
        </p>
        </>}
      </section>


    </div>
  );
}

