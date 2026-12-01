"use client";

import { Orbitron } from "next/font/google";
import {
  Trophy,
  Zap,
  Star,
  Sparkles,
  Target,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface RewardsLevelProps {
  summary: {
    totalXP: number;
    level: number;
  };
}

const formatXP = (value: number) => {
  return new Intl.NumberFormat("en-US").format(
    Number.isFinite(value) ? Math.max(0, value) : 0
  );
};

export function RewardsLevel({ summary }: RewardsLevelProps) {
  const currentXP = Math.max(0, Number(summary?.totalXP) || 0);
  const currentLevel = Math.max(
    1,
    Math.floor(Number(summary?.level) || 1)
  );

  return (
    <section className={`${orbitron.className} relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm transition-colors dark:border-slate-800/60 dark:bg-[#0b0e14] dark:text-white`}>
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-sky-500/10 blur-[100px]" />

      <div className="relative p-4 sm:p-6 lg:p-7">
        {/* HEADER */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                <Trophy className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>

              <div>
                <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                  Level Progress
                </h2>

                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  ESDS Rewards Journey
                </p>
              </div>
            </div>

            <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
              Keep participating in the ESDS ecosystem to earn XP,
              increase your level, and unlock achievements.
            </p>
          </div>

          {/* CURRENT LEVEL */}
          <div className="flex items-center gap-3 self-start rounded-2xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 sm:self-auto">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
              <Star className="h-6 w-6 fill-blue-500/20 text-blue-600 dark:text-blue-400" />

              <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-yellow-500" />
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Current Level
              </p>

              <p className="mt-0.5 text-xl font-extrabold">
                Level {currentLevel}
              </p>
            </div>
          </div>
        </div>

        {/* MAIN XP CARD */}
        <div className="relative mt-7 overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.08] via-transparent to-sky-500/[0.06] p-5 sm:p-6">
          <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-500/10">
                  <Zap className="h-4 w-4 text-yellow-500" />
                </div>

                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Total Experience Points
                </span>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <h3 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {formatXP(currentXP)}
                </h3>

                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                  XP
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Your accumulated experience in ESDS Swap.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/70 px-4 py-3 dark:border-slate-800/60 dark:bg-[#131823]/80">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Your Status
                </p>

                <p className="mt-1 text-sm font-bold">
                  Level {currentLevel}
                </p>
              </div>

              <ArrowUpRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        {/* LEVEL PROGRESS */}
        <div className="mt-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-bold">
                Level Progress
              </h3>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Track your journey toward the next level.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5 text-[10px] font-semibold text-yellow-600 dark:text-yellow-500">
              <Target className="h-3.5 w-3.5" />
              XP threshold not configured
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-[#131823]"
            role="progressbar"
            aria-valuenow={0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Level progress unavailable because XP thresholds are not configured"
          >
            <div className="h-full w-0 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400" />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{formatXP(currentXP)} XP earned</span>

            <span>Next level requirement unavailable</span>
          </div>
        </div>

        {/* LEVEL INFORMATION */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* TOTAL XP */}
          <div className="group rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500/10">
                <Zap className="h-4 w-4 text-yellow-500" />
              </div>

              <ShieldCheck className="h-4 w-4 text-slate-400" />
            </div>

            <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
              Total XP
            </p>

            <p className="mt-1 text-xl font-extrabold">
              {formatXP(currentXP)}
              <span className="ml-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                XP
              </span>
            </p>
          </div>

          {/* CURRENT LEVEL */}
          <div className="group rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10">
                <Trophy className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>

              <Star className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>

            <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
              Current Level
            </p>

            <p className="mt-1 text-xl font-extrabold">
              {currentLevel}
            </p>
          </div>

          {/* NEXT MILESTONE */}
          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 transition-colors hover:bg-blue-500/10">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/10">
                <Sparkles className="h-4 w-4 text-purple-500" />
              </div>

              <ArrowUpRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>

            <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
              Next Milestone
            </p>

            <p className="mt-1 text-xl font-extrabold">
              Level {currentLevel + 1}
            </p>

            <p className="mt-1 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
              XP requirement has not been configured.
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-500/10 bg-blue-500/[0.04] p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>

          <div>
            <p className="text-xs font-bold">
              Keep Building Your Rewards Journey
            </p>

            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Participate in eligible ESDS Swap activities to
              accumulate XP and progress through the rewards program.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}