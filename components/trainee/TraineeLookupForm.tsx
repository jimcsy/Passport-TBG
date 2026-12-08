"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { lookupTrainee } from "@/lib/auth/actions";

export function TraineeLookupForm() {
  const router = useRouter();
  const [traineeCode, setTraineeCode] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData();
    formData.append("traineeCode", traineeCode);
    formData.append("email", email);

    startTransition(async () => {
      const result = await lookupTrainee(null, formData);
      if (result.success && result.redirectTo) {
        router.push(result.redirectTo);
        router.refresh();
      } else if (result.error) {
        setError(result.error);
      }
    });
  };

  const handleQuickFill = () => {
    setTraineeCode("TBG-2024-001");
    setEmail("trainee@bistro.com.ph");
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl bg-beat-maroon/5 p-3.5 text-xs text-beat-maroon border border-beat-maroon/25 animate-in fade-in">
          <AlertCircle className="h-4 w-4 shrink-0 text-beat-maroon mt-0.5" />
          <p className="font-medium leading-relaxed">{error}</p>
        </div>
      )}

      <div>
        <label
          htmlFor="traineeCode"
          className="block text-[11px] font-semibold uppercase tracking-[.1em] text-beat-cocoa mb-1.5"
        >
          Trainee code
        </label>
        <input
          id="traineeCode"
          name="traineeCode"
          type="text"
          value={traineeCode}
          onChange={(e) => setTraineeCode(e.target.value.toUpperCase())}
          placeholder="e.g. TBG-2024-001"
          required
          disabled={isPending}
          className="w-full rounded-xl border border-beat-gold/30 bg-white/85 px-4 py-3 text-sm font-semibold tracking-wider text-beat-ink placeholder:text-beat-muted/70 shadow-2xs focus:border-beat-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-beat-gold/20 transition-all uppercase"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-[11px] font-semibold uppercase tracking-[.1em] text-beat-cocoa mb-1.5"
        >
          Registered email
        </label>
        <input
          id="email"
          name="email"
          autoComplete="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. trainee@bistro.com.ph"
          required
          disabled={isPending}
          className="w-full rounded-xl border border-beat-gold/30 bg-white/85 px-4 py-3 text-sm text-beat-ink placeholder:text-beat-muted/70 shadow-2xs focus:border-beat-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-beat-gold/20 transition-all"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-beat-maroon py-3.5 px-4 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(92,29,36,0.24),inset_0_1px_0_rgba(255,255,255,0.18)] hover:-translate-y-0.5 hover:bg-beat-maroon-dark hover:shadow-[0_10px_24px_rgba(92,29,36,0.3)] active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-beat-gold/40 transition-all disabled:opacity-70 disabled:translate-y-0 disabled:cursor-not-allowed group cursor-pointer"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-beat-gold" />
            <span>Signing in…</span>
          </>
        ) : (
          <>
            <BookOpen className="h-4 w-4 text-beat-gold" />
            <span>Continue</span>
            <ArrowRight className="h-4 w-4 " />
          </>
        )}
      </button>

      {/* Quick Test Demo Button */}
      {process.env.NODE_ENV === "development" && <div className="pt-2 flex items-center justify-center">
        <button
          type="button"
          onClick={handleQuickFill}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 text-xs text-beat-gold hover:text-beat-gold-dark font-medium transition-colors cursor-pointer"
        >
          Use demo trainee
        </button>
      </div>}
    </form>
  );
}
