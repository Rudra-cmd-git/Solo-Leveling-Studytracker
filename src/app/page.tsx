import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesColumn,
  ChevronRight,
  Flame,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Users,
} from "lucide-react";
import { Panel } from "@/components/system/panel";
import { RankBadge } from "@/components/system/rank-badge";
import { StatBar } from "@/components/system/meter";
import { HunterAvatar } from "@/components/system/hunter-avatar";
import { RANKS } from "@/lib/progression";
import { formatNumber } from "@/lib/format";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getLeaderboard } from "@/lib/data/leaderboard";
import { getOptionalHunter } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** The four supporting features; the focus timer is the lead bento card. */
const FEATURES = [
  {
    icon: BookOpen,
    title: "Any syllabus",
    body: "Create your own subjects, chapters and topics. Nothing is hardcoded to a single exam or board.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Analytics that mean something",
    body: "Daily consistency, subject distribution and XP curves computed in the database from your own records.",
  },
  {
    icon: ShieldCheck,
    title: "Private by default choices",
    body: "Control whether your profile is public and whether you appear on the leaderboard. Your email is never exposed.",
  },
];

/**
 * Accounts created by the verification scripts. They are real rows, but a board
 * full of "probe…" and "verify…" hunters with 0 XP advertises an empty product,
 * so the landing page hides them and shows an honest first-run state instead.
 */
const TEST_HANDLE = /^(probe|verify[-_]|finish[-_]?check|hunter-verify)/i;

/**
 * Embers drifting up through the hero light. Positions and timings are fixed
 * (not random) so the scene renders identically on the server and the client,
 * and so hydration never sees a different sky.
 */
const EMBERS: {
  left: string;
  dur: string;
  delay: string;
  drift: string;
  peak: number;
  gold?: boolean;
}[] = [
  { left: "3%", dur: "14s", delay: "-3s", drift: "30px", peak: 0.75 },
  { left: "8%", dur: "17s", delay: "-9s", drift: "-18px", peak: 0.65 },
  { left: "13%", dur: "13s", delay: "-6s", drift: "24px", peak: 0.9, gold: true },
  { left: "18%", dur: "16s", delay: "-12s", drift: "-26px", peak: 0.7 },
  { left: "24%", dur: "14s", delay: "-4.5s", drift: "18px", peak: 0.8 },
  { left: "30%", dur: "18s", delay: "-14s", drift: "-22px", peak: 0.75 },
  { left: "36%", dur: "13s", delay: "-8s", drift: "28px", peak: 0.9, gold: true },
  { left: "42%", dur: "15s", delay: "-1.5s", drift: "-30px", peak: 0.7 },
  { left: "48%", dur: "17s", delay: "-11s", drift: "20px", peak: 0.65 },
  { left: "54%", dur: "12s", delay: "-5s", drift: "-24px", peak: 0.85 },
  { left: "60%", dur: "16s", delay: "-13s", drift: "26px", peak: 0.7, gold: true },
  { left: "66%", dur: "13s", delay: "-7s", drift: "-20px", peak: 0.75 },
  { left: "72%", dur: "15s", delay: "-2.5s", drift: "22px", peak: 0.7 },
  { left: "78%", dur: "18s", delay: "-10s", drift: "-26px", peak: 0.75, gold: true },
  { left: "84%", dur: "14s", delay: "-8.5s", drift: "-18px", peak: 0.65 },
  { left: "89%", dur: "16s", delay: "-4s", drift: "24px", peak: 0.8 },
  { left: "94%", dur: "13s", delay: "-6.5s", drift: "-22px", peak: 0.75, gold: true },
  { left: "95%", dur: "15s", delay: "-11.5s", drift: "18px", peak: 0.6 },
];

/** Hero headline lines, split for the word-by-word reveal. */
const HEADLINE_TOP = ["Every", "hour", "you"];
const HEADLINE_BOTTOM = ["study", "is a"];

const STEPS = [
  { step: "01", title: "Awaken", body: "Register and receive a Hunter ID. You begin at Level 1, F-Rank." },
  { step: "02", title: "Build your field", body: "Add the subjects and topics you actually study." },
  { step: "03", title: "Clear sessions", body: "Run the focus timer. Every credited minute is one XP." },
  { step: "04", title: "Ascend", body: "Complete quests, unlock achievements, climb the global board." },
];

export default async function LandingPage() {
  const { user } = await getOptionalHunter();

  let topHunters: Awaited<ReturnType<typeof getLeaderboard>>["rows"] = [];
  if (isSupabaseConfigured) {
    try {
      const board = await getLeaderboard({ period: "all", pageSize: 5 });
      const real = board.rows.filter((row) => !TEST_HANDLE.test(row.username));
      // An all-zero board means nobody has finished a verified session yet.
      topHunters = real.some((row) => Number(row.period_xp) > 0) ? real : [];
    } catch {
      topHunters = [];
    }
  }

  return (
    <div className="relative">
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#05070c]/70 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[82rem] items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href="/" className="group flex items-center gap-2.5">
            {/* Sigil: a rotated square inside a ring, the System's mark. */}
            <span className="relative flex h-9 w-9 items-center justify-center" aria-hidden>
              <span className="absolute inset-0 rounded-[10px] border border-white/10 bg-[linear-gradient(180deg,rgba(74,227,255,0.14),rgba(5,8,14,0.2))]" />
              <span className="absolute inset-[7px] rotate-45 rounded-[2px] border border-cyan/50 shadow-[0_0_14px_-2px_rgba(74,227,255,0.8)]" />
              <span className="absolute inset-[12px] rotate-45 rounded-[1px] bg-cyan/80 shadow-[0_0_10px_rgba(74,227,255,0.9)]" />
            </span>
            <span className="leading-none">
              <span className="block text-[0.9rem] font-semibold tracking-[-0.01em] text-text">Hunter System</span>
              <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.3em] text-faint">
                Study Protocol
              </span>
            </span>
          </Link>

          <nav className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/leaderboard"
              className="hidden px-2 text-[0.8rem] text-muted transition-colors hover:text-text sm:block"
            >
              Leaderboard
            </Link>
            {user ? (
              <Link href="/dashboard" className="btn btn-primary px-4 py-2 text-[0.8rem]">
                Enter the System <ArrowRight size={14} aria-hidden />
              </Link>
            ) : (
              <>
                <Link href="/login" className="btn btn-ghost px-3.5 py-2 text-[0.8rem]">
                  Sign in
                </Link>
                <Link href="/signup" className="btn btn-primary px-4 py-2 text-[0.8rem]">
                  Awaken <ArrowRight size={14} aria-hidden />
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/*
        Hero: a full-viewport gate scene. One key light, one portal, one window.
        The entrance is staged like a film title sequence: pill, words, promise,
        then the System boots its log in front of you.
      */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-28 pt-32">
        <div className="hero-keylight" aria-hidden />
        <div className="hero-portal" aria-hidden />
        <div className="hero-grain" aria-hidden />

        {/* Cold light drifting up through the stage. */}
        <div className="ember-field" aria-hidden>
          {EMBERS.map((ember, index) => (
            <span
              key={index}
              className={`ember${ember.gold ? " ember-gold" : ""}`}
              style={{
                left: ember.left,
                "--dur": ember.dur,
                "--delay": ember.delay,
                "--drift": ember.drift,
                "--peak": ember.peak,
              } as React.CSSProperties}
            />
          ))}
        </div>

        {/*
          The gate: a static ring, a tick dial, the bright conic sweep, two
          counter-rotating arcs and a core of light. It sits outside the
          window's bounding box so it reads as one ring, centred on the
          composition; every layer moves at its own speed, so it feels like
          machinery rather than one spinning ornament.
        */}
        <div
          aria-hidden
          className="gate-field pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <div className="relative h-[46rem] w-[46rem]">
            <span className="gate-core absolute inset-0" />
            <span className="gate-ring absolute inset-[8%]" />
            <span className="gate-ticks absolute inset-0" />
            <span className="gate absolute inset-[-6%]" />
            <span className="gate-arc absolute inset-[2%]" />
            <span className="gate-arc-2 absolute inset-0" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[82rem] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div>
              <span className="status-pill reveal" style={{ animationDelay: "0.05s" }}>
                <span className="dot" aria-hidden />
                Awakening protocol · open
              </span>

              {/*
                Each word rises out of its own mask on a stagger, so the headline
                reads as a sequence rather than a block fade. The full sentence is
                carried by aria-label for assistive tech.
              */}
              <h1
                className="display-hero mt-7 text-[2.9rem] sm:text-[4rem] lg:text-[4.6rem]"
                aria-label="Every hour you study is a raid."
              >
                <span className="block" aria-hidden>
                  {HEADLINE_TOP.map((word, i) => (
                    <span key={word} className="word-mask">
                      {/* The sheen rides the animated span itself: a transformed
                          child cannot be clipped by an ancestor's text mask. */}
                      <span className="text-sheen" style={{ animationDelay: `${0.18 + i * 0.09}s` }}>
                        {word}
                      </span>
                    </span>
                  ))}
                </span>
                <span className="block" aria-hidden>
                  {HEADLINE_BOTTOM.map((word, i) => (
                    <span key={word} className="word-mask">
                      <span className="text-sheen" style={{ animationDelay: `${0.45 + i * 0.09}s` }}>
                        {word}
                      </span>
                    </span>
                  ))}
                  <span className="word-mask">
                    <span className="text-sheen-cyan" style={{ animationDelay: "0.63s" }}>raid.</span>
                  </span>
                </span>
              </h1>

              <p
                className="reveal mt-6 max-w-lg text-[0.95rem] leading-[1.75] text-muted"
                style={{ animationDelay: "0.72s" }}
              >
                Hunter System turns focused study into progression. Run verified focus sessions, clear daily quests,
                earn experience, and climb from F-Rank to S-Rank on a global leaderboard of real hunters.
              </p>

              <div className="reveal mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.86s" }}>
              <Link href={user ? "/dashboard" : "/signup"} className="btn btn-primary px-6 py-3">
                {user ? "Return to your status window" : "Begin your awakening"}
                <ChevronRight size={15} aria-hidden />
              </Link>
              <Link href="/leaderboard" className="btn btn-ghost px-5 py-3">
                <Trophy size={15} aria-hidden /> View rankings
              </Link>
            </div>

              {/* Three facts on hairlines, not three more boxes. */}
              <dl
                className="reveal mt-11 flex flex-wrap items-stretch gap-x-8 gap-y-4"
                style={{ animationDelay: "1s" }}
              >
              {[
                { label: "Ranks", value: "7" },
                { label: "XP per minute", value: "1" },
                { label: "To start", value: "Free" },
              ].map((item, index) => (
                <div key={item.label} className={index > 0 ? "sm:border-l sm:border-white/[0.08] sm:pl-8" : ""}>
                  <dt className="hud-label">{item.label}</dt>
                  <dd className="mt-1.5 text-xl font-medium tracking-[-0.02em] text-text">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

            {/* The System's own window, held inside the gate. */}
            <div className="relative">
              <div className="animate-float" style={{ animationDelay: "2.4s" }}>
                <div className="status-window animate-rise relative">
                  <div className="status-window-bar">
                    <span className="status-window-id">[ SYSTEM ] · Status window</span>
                    <span className="flex items-center gap-1.5" aria-hidden>
                      <span className="h-1 w-1 rounded-full bg-cyan/80 shadow-[0_0_8px_rgba(74,227,255,0.9)]" />
                      <span className="h-1 w-1 rounded-full bg-violet/70" />
                      <span className="h-1 w-1 rounded-full bg-gold/70" />
                    </span>
                  </div>

                  <div className="space-y-3.5 p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <HunterAvatar username="Hunter" rank="C" size={48} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium tracking-[-0.01em] text-text">Hunter Record</p>
                        <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-faint">
                          ID · H-XXXXXXXX
                        </p>
                      </div>
                      <RankBadge rank="C" size="md" />
                    </div>

                    <div className="hairline" />

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="hud-label">Level</p>
                        <p className="numeric mt-1.5 text-2xl text-text">12</p>
                      </div>
                      <div>
                        <p className="hud-label">Study hours</p>
                        <p className="numeric mt-1.5 text-2xl text-text">34.5</p>
                      </div>
                    </div>

                    <StatBar value={620} max={1000} label="XP to next level" rightLabel="620 / 1000" />

                    {/* The boot sequence: log lines arrive one by one. */}
                    <div className="rounded-lg border border-white/[0.07] bg-black/30 p-3">
                      {[
                        { text: "SESSION RECORDED · 45 MINUTES", tone: "text-cyan/90", delay: "1.15s", caret: false },
                        { text: "QUEST COMPLETED · ONE HOUR FORGED", tone: "text-violet/90", delay: "1.55s", caret: false },
                        { text: "LEVEL PROGRESSION AVAILABLE", tone: "text-mint/90", delay: "1.95s", caret: true },
                      ].map((line) => (
                        <p
                          key={line.text}
                          className={`log-line font-mono text-[0.6rem] tracking-[0.07em] ${line.tone}${
                            line.caret ? " caret" : ""
                          }`}
                          style={{ animationDelay: line.delay }}
                        >
                          <span className="mr-1.5 text-faint">›</span>
                          {line.text}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-cue" aria-hidden>
          <span>Descend</span>
          <span className="scroll-cue-line" />
        </div>
        <div className="hero-fade" aria-hidden />
      </section>

      {/* How it works — four stops on one rail, not four more boxes */}
      <section className="mx-auto w-full max-w-[82rem] px-4 pb-20 sm:px-6">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">The cycle</p>
            <h2 className="section-title mt-2">Four steps from zero to Monarch</h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-muted">
            No streak to babysit, nothing to buy. Progress comes from verified focus time only.
          </p>
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.step} className="cycle-step">
              <span className="cycle-node">{step.step}</span>
              <p className="mt-4 text-[0.85rem] font-medium tracking-[-0.01em] text-text">{step.title}</p>
              <p className="card-body mt-1.5 max-w-[27ch]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rank ladder — one panel of rungs, each carrying its own accent */}
      <section className="mx-auto w-full max-w-[82rem] px-4 pb-20 sm:px-6">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">The rank ladder</p>
            <h2 className="section-title mt-2">Seven ranks, earned on lifetime XP</h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-muted">
            Thresholds live in the database. Nothing here can be bought, edited or randomly assigned.
          </p>
        </div>

        <Panel className="mt-6 p-3 pt-4 sm:p-4 sm:pt-5">
          <ol className="grid gap-2.5 pt-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {RANKS.map((rank) => (
              <li
                key={rank.code}
                className="rank-rung px-3 py-3"
                style={{ "--rung-color": rank.color } as React.CSSProperties}
              >
                <RankBadge rank={rank.code} size="md" />
                <p className="mt-2.5 text-[0.78rem] text-text">{rank.blurb}</p>
                <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted/80">
                  from {formatNumber(rank.minXp)} XP
                </p>
              </li>
            ))}
          </ol>
        </Panel>
      </section>

      {/* Live board — placed after the rules are explained, so an empty board is
          not the second thing a visitor sees. */}
      <section className="mx-auto w-full max-w-[82rem] px-4 pb-20 sm:px-6">
        <div className="section-head mb-6">
          <div>
            <p className="section-eyebrow">Live board</p>
            <h2 className="section-title mt-2">The hunters who are actually grinding</h2>
          </div>
          <Link
            href="/leaderboard"
            className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-cyan"
          >
            Full board <ChevronRight size={13} aria-hidden />
          </Link>
        </div>

        <Panel quiet className="p-4 sm:p-5">
          {topHunters.length === 0 ? (
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/10 text-gold">
                  <Flame size={14} aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-text">The board opens with the first verified session.</p>
                  <p className="card-body mt-1 max-w-lg">
                    Nothing here is seeded or simulated. Finish one focus session and it takes rank #1 until someone
                    studies more.
                  </p>
                </div>
              </div>
              <Link href={user ? "/study" : "/signup"} className="btn btn-primary px-4 py-2 text-xs">
                {user ? "Start a session" : "Be the first hunter"} <ArrowRight size={13} aria-hidden />
              </Link>
            </div>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {topHunters.map((hunter) => (
                <li key={hunter.user_id}>
                  <Link
                    href={`/hunters/${hunter.username}`}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.018] px-2.5 py-2 transition-colors hover:border-cyan/35 hover:bg-white/[0.035]"
                  >
                    <span className="numeric w-5 text-center text-xs text-faint">{hunter.rank_position}</span>
                    <HunterAvatar
                      username={hunter.username}
                      avatarUrl={hunter.avatar_url}
                      rank={hunter.hunter_rank}
                      size={30}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs text-text">{hunter.username}</span>
                      <span className="numeric block text-[0.6rem] text-faint">{formatNumber(hunter.period_xp)} XP</span>
                    </span>
                    <RankBadge rank={hunter.hunter_rank} size="sm" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </section>

      {/* Features — bento, so the eye has a landing point */}
      <section className="mx-auto w-full max-w-[82rem] px-4 pb-20 sm:px-6">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">The machinery</p>
            <h2 className="section-title mt-2">Built like a system, not a spreadsheet</h2>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-6">
          <Panel quiet className="bento-lead flex flex-col p-5 md:col-span-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.82rem] font-medium tracking-[-0.01em] text-text">Server-verified focus timer</p>
              <span className="rounded-md border border-white/10 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                anti-cheat
              </span>
            </div>
            <p className="card-body mt-2.5 max-w-md">
              Start, pause, resume and complete a session. Credited time comes from server timestamps and heartbeat
              gaps, so the clock on your device can never earn you a minute.
            </p>

            <div className="mock-timer mt-6 w-full">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan/30 bg-cyan/10 text-cyan shadow-[inset_0_0_18px_-6px_rgba(74,227,255,0.9)]">
                <Timer size={16} aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="mock-timer-digits">01:24:36</p>
                <p className="hud-label mt-2 text-[0.6rem]">Deep work · Biology</p>
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <p className="hud-label text-[0.6rem]">Credited</p>
                <p className="numeric mt-1 text-sm text-mint">84 min</p>
              </div>
              <span className="shrink-0 rounded-md border border-mint/30 bg-mint/10 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mint">
                live
              </span>
            </div>

            <p className="mt-auto pt-5 font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.16em] text-muted/70">
              Heartbeat every 20s · idle time earns nothing · replaying a completion pays once
            </p>
          </Panel>

          <Panel quiet className="flex flex-col p-4 md:col-span-2">
            <div className="flex items-start justify-between gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan/20 bg-cyan/8 text-cyan">
                <ScrollText size={15} aria-hidden />
              </span>
              <span className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                daily · 14h left
              </span>
            </div>
            <p className="mt-3 text-[0.78rem] font-medium tracking-[-0.01em] text-text">
              Daily, weekly, special quests
            </p>
            <p className="card-body mt-1.5">
              Deterministic rules generate fresh objectives each period, scored from the study you actually did.
            </p>

            <ul className="mt-4 space-y-1.5">
              {[
                { label: "Clear 60 focused minutes", xp: 40, state: "done" as const },
                { label: "Study before 09:00", xp: 60, state: "done" as const },
                { label: "Three sessions this week", xp: 80, state: "open" as const },
              ].map((quest) => (
                <li
                  key={quest.label}
                  className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.015] px-2 py-1.5"
                >
                  <span
                    className={
                      quest.state === "done"
                        ? "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border border-mint/50 bg-mint/20 text-[0.5rem] text-mint"
                        : "h-3.5 w-3.5 shrink-0 rounded-[3px] border border-white/20"
                    }
                    aria-hidden
                  >
                    {quest.state === "done" ? "✓" : null}
                  </span>
                  <span
                    className={`min-w-0 flex-1 truncate text-[0.72rem] ${
                      quest.state === "done" ? "text-faint line-through decoration-faint/40" : "text-muted"
                    }`}
                  >
                    {quest.label}
                  </span>
                  <span
                    className={`numeric shrink-0 text-[0.62rem] ${
                      quest.state === "done" ? "text-mint" : "text-faint"
                    }`}
                  >
                    +{quest.xp}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-4">
              <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint">
                <span>2 of 3 cleared</span>
                <span className="numeric text-mint">+100 XP</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-mint/80 to-cyan/70" />
              </div>
            </div>
          </Panel>

          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <Panel key={feature.title} quiet className="p-4 md:col-span-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan/20 bg-cyan/8 text-cyan">
                  <Icon size={15} aria-hidden />
                </span>
                <p className="mt-3 text-[0.78rem] font-medium tracking-[-0.01em] text-text">{feature.title}</p>
                <p className="card-body mt-1.5">{feature.body}</p>
              </Panel>
            );
          })}
        </div>
      </section>

      {/* CTA — the Monarch's moment, the only gold on the page */}
      <section className="mx-auto w-full max-w-[82rem] px-4 pb-20 sm:px-6">
        <Panel glow className="relative overflow-hidden px-6 py-11 text-center sm:px-10 sm:py-14">
          <span
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(233,193,123,0.16),transparent_70%)]"
            aria-hidden
          />
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-gold/80">[ SYSTEM ]</p>
          <h2 className="display-hero mt-4 text-[2.1rem] sm:text-[2.9rem]">
            <span className="text-sheen">The System is waiting.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Free to join. No paid tiers, no ads, no streak shaming. Just your focus, measured honestly, turned into
            progression.
          </p>

          <div className="rune-divider mx-auto mt-8 max-w-[16rem]" aria-hidden />

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={user ? "/study" : "/signup"} className="btn btn-gold px-7 py-3">
              {user ? "Start a session" : "Awaken now"} <ArrowRight size={15} aria-hidden />
            </Link>
            <Link href="/leaderboard" className="btn btn-ghost px-5 py-3">
              <Users size={15} aria-hidden /> See who is climbing
            </Link>
          </div>
        </Panel>
      </section>

      <footer className="border-t border-white/[0.06] px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-[82rem] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Sparkles size={12} className="text-cyan/60" aria-hidden />
            <p className="text-[0.68rem] text-faint">
              Hunter System · original design inspired by progression-RPG interfaces. Not affiliated with any published
              work.
            </p>
          </div>
          <div className="flex items-center gap-5 text-[0.68rem] text-faint">
            <Link href="/leaderboard" className="transition-colors hover:text-text">
              Leaderboard
            </Link>
            <Link href="/login" className="transition-colors hover:text-text">
              Sign in
            </Link>
            <Link href="/signup" className="transition-colors hover:text-text">
              Awaken
            </Link>
            <span className="inline-flex items-center gap-1">
              <Flame size={11} className="text-gold" aria-hidden /> Free forever tier
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
