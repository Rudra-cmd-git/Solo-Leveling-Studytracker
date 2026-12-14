import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ShieldCheck, Timer, Trophy } from "lucide-react";
import { RANKS } from "@/lib/progression";
import { RankBadge } from "@/components/system/rank-badge";
import { EmberField } from "@/components/system/ember-field";
import { DecodeText } from "@/components/system/decode-text";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-[76rem] flex-col px-4 py-6 sm:px-6">
      <div className="hero-keylight" aria-hidden />
      <div className="hero-grain" aria-hidden />
      <div className="beam-field" aria-hidden>
        <span className="beam beam-1" />
        <span className="beam beam-2" />
      </div>
      <span className="orb left-[4%] top-[18%] h-20 w-20 opacity-60" aria-hidden />
      <span className="orb orb-gold right-[6%] bottom-[14%] h-12 w-12 opacity-50" aria-hidden />
      <EmberField />

      {/*
        The same gate as the landing stage, dimmer, centred on the
        composition. Identity checks happen inside the System too.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 opacity-50 lg:block"
      >
        <div className="gate-field relative h-[46rem] w-[46rem]">
          <span className="gate-core absolute inset-0" />
          <span className="gate-ring absolute inset-[8%]" />
          <span className="gate-ticks absolute inset-0" />
          <span className="gate absolute inset-[-6%]" />
          <span className="gate-arc absolute inset-[2%]" />
        </div>
      </div>

      <div className="relative flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center" aria-hidden>
            <span className="absolute inset-0 rounded-[10px] border border-white/10 bg-[linear-gradient(180deg,rgba(74,227,255,0.14),rgba(5,8,14,0.2))]" />
            <span className="absolute inset-[7px] rotate-45 rounded-[2px] border border-cyan/50 shadow-[0_0_14px_-2px_rgba(74,227,255,0.8)]" />
            <span className="absolute inset-[12px] rotate-45 rounded-[1px] bg-cyan/80 shadow-[0_0_10px_rgba(74,227,255,0.9)]" />
          </span>
          <span className="leading-none">
            <span className="block text-[0.88rem] font-semibold tracking-[-0.01em] text-text">Hunter System</span>
            <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.3em] text-faint">
              Study Protocol
            </span>
          </span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-text"
        >
          <ArrowLeft size={12} aria-hidden /> Back
        </Link>
      </div>

      {/* Both columns start on the same line: a card floating half a line below the
          headline reads as a mistake, not a composition. */}
      <div className="relative grid flex-1 content-center items-start gap-10 py-10 lg:grid-cols-[1fr_0.86fr] lg:gap-16">
        <div className="order-2 animate-rise lg:order-1">
          <p className="section-eyebrow">{eyebrow.replace(/^\[SYSTEM\]\s*/i, "")}</p>
          <h1 className="display-hero mt-4 text-[2.3rem] sm:text-[3rem]">
            <DecodeText text={title} delay={0.55} className="text-sheen" />
          </h1>
          <p className="mt-5 max-w-md text-sm leading-[1.75] text-muted">{subtitle}</p>

          <ul className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {[
              { icon: Timer, text: "Server-verified focus sessions — 1 credited minute = 1 XP" },
              { icon: Trophy, text: "Global leaderboards with weekly and monthly windows" },
              { icon: ShieldCheck, text: "Row Level Security on every table; your email stays private" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="flex items-start gap-3 py-3 text-xs leading-relaxed text-muted">
                  <Icon size={13} className="mt-0.5 shrink-0 text-cyan/70" aria-hidden />
                  {item.text}
                </li>
              );
            })}
          </ul>

          <div className="mt-7">
            <p className="hud-label mb-2.5">Rank ladder</p>
            <div className="flex flex-wrap gap-1.5">
              {RANKS.map((rank) => (
                <RankBadge key={rank.code} rank={rank.code} size="sm" />
              ))}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="status-window animate-rise">
            <div className="status-window-bar">
              <span className="status-window-id">[ SYSTEM ] · Identity check</span>
              <span className="flex items-center gap-1.5" aria-hidden>
                <span className="h-1 w-1 rounded-full bg-cyan/80 shadow-[0_0_8px_rgba(74,227,255,0.9)]" />
                <span className="h-1 w-1 rounded-full bg-violet/70" />
                <span className="h-1 w-1 rounded-full bg-gold/70" />
              </span>
            </div>
            <div className="p-5 sm:p-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
