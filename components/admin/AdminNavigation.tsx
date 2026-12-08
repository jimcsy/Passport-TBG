"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CheckSquare, GitBranch, Inbox, ShieldCheck, Users } from "lucide-react";
import { ReviewNotifications } from "./ReviewNotifications";
import { TrainerAccountMenu } from "./TrainerAccountMenu";

interface AdminNavigationProps {
  admin: { fullName: string; employeeId: string; role: string };
  signOut: () => Promise<void>;
}

const links = [
  { href: "/trainer", label: "Hub", icon: Home },
  { href: "/trainer/queue", label: "Verifications", icon: ShieldCheck },
  { href: "/trainer/plans", label: "Training Content", icon: GitBranch },
  { href: "/trainer/trainees", label: "Trainees", icon: Users },
];

export function AdminNavigation({ admin, signOut }: AdminNavigationProps) {
  const pathname = usePathname();

  return (
    <>
      <a href="#trainer-main" className="sr-only fixed left-4 top-4 z-50 rounded-md bg-beat-maroon px-4 py-3 font-semibold text-white focus:not-sr-only">Skip to content</a>
      <nav aria-label="Mobile trainer navigation" className="trainer-bottom-nav glass-chrome fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 rounded-t-2xl border-x-0 border-b-0 px-2 pb-[env(safe-area-inset-bottom)] md:hidden">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/trainer" && pathname.startsWith(`${href}/`)) || (href === "/trainer/queue" && pathname.startsWith("/trainer/batch"));
          return <Link key={href} href={href} aria-label={label} title={label} aria-current={active ? "page" : undefined} className={`flex min-h-16 items-center justify-center border-t-[3px] ${active ? "border-beat-gold text-beat-maroon" : "border-transparent text-beat-cocoa/70"}`}><Icon aria-hidden="true" className="h-5 w-5" /></Link>;
        })}
      </nav>
      <header className="sticky top-3 z-30 px-4 font-sans sm:px-8">
        <div className="glass-chrome mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 rounded-full px-4 py-2 sm:gap-x-5 sm:px-6">
          <Link href="/trainer" aria-label="Trainer hub" className="flex min-w-0 items-center gap-2.5 rounded-full py-1 sm:gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-beat-maroon text-beat-gold shadow-[0_4px_12px_rgba(92,29,36,0.22)]"><ShieldCheck aria-hidden="true" className="h-4 w-4" /></span>
            <span><span className="block text-sm font-bold tracking-tight text-beat-ink sm:text-[15px]">Trainer workspace</span><span className="block text-[9px] font-medium uppercase tracking-[.1em] text-beat-muted sm:text-[10px]">The Bistro Group · BEAT</span></span>
          </Link>
          <nav aria-label="Trainer navigation" className="hidden md:block order-3 w-full overflow-x-auto pt-2 xl:order-none xl:w-auto xl:pt-0">
            <ul className="flex items-center gap-1.5">
              {links.map(({ href, label, icon: Icon }) => {
                const active =
                  pathname === href ||
                  (href !== "/trainer" && pathname.startsWith(`${href}/`)) ||
                  (href === "/trainer/queue" && pathname.startsWith("/trainer/batch"));
                return (
                  <li key={href} className="flex">
                    <Link href={href} aria-current={active ? pathname === href ? "page" : "location" : undefined}
                      className={`inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13.5px] transition-all ${active ? "bg-beat-maroon font-semibold text-white shadow-[0_6px_16px_rgba(92,29,36,0.24)]" : "font-medium text-beat-cocoa hover:bg-beat-maroon/5 hover:text-beat-ink"}`}>
                      <Icon aria-hidden="true" className={`h-4 w-4 ${active ? "text-beat-gold" : "text-beat-cocoa/60"}`} />{label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <ReviewNotifications />
            <TrainerAccountMenu admin={admin} signOut={signOut} />
          </div>
        </div>
      </header>
    </>
  );
}
