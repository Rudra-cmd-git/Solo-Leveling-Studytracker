import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { getOptionalHunter } from "@/lib/auth";

/** Public chrome. Mirrors the landing header so the product reads as one system. */
export async function PublicHeader() {
  const { user } = await getOptionalHunter();

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#05070c]/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[82rem] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center" aria-hidden>
            <span className="absolute inset-0 rounded-[9px] border border-white/10 bg-[linear-gradient(180deg,rgba(74,227,255,0.14),rgba(5,8,14,0.2))]" />
            <span className="absolute inset-[6px] rotate-45 rounded-[2px] border border-cyan/50 shadow-[0_0_12px_-2px_rgba(74,227,255,0.8)]" />
            <span className="absolute inset-[11px] rotate-45 rounded-[1px] bg-cyan/80 shadow-[0_0_8px_rgba(74,227,255,0.9)]" />
          </span>
          <span className="leading-none">
            <span className="block text-[0.8rem] font-semibold tracking-[-0.01em] text-text">Hunter System</span>
            <span className="mt-1 block font-mono text-[0.52rem] uppercase tracking-[0.3em] text-faint">
              Study Protocol
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/leaderboard"
            className="hidden items-center gap-1.5 px-2 text-xs text-muted transition-colors hover:text-text sm:inline-flex"
          >
            <Trophy size={12} aria-hidden /> Leaderboard
          </Link>
          {user ? (
            <Link href="/dashboard" className="btn btn-primary px-3.5 py-1.5 text-xs">
              Status window <ArrowRight size={12} aria-hidden />
            </Link>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost px-3 py-1.5 text-xs">
                Sign in
              </Link>
              <Link href="/signup" className="btn btn-primary px-3.5 py-1.5 text-xs">
                Awaken
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
