"use client";

import {
  Trophy,
  Zap,
  Star,
  Sparkles,
  Target,
  ArrowUpRight,
} from "lucide-react";

interface RewardsLevelProps {
  summary: {
    totalXP: number;
    level: number;
  };
}

export function RewardsLevel({ summary }: RewardsLevelProps) {
  const currentXP = summary.totalXP;
  const currentLevel = summary.level;

  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 transition-colors dark:border-slate-800/60 dark:bg-[#0b0e14] dark:text-white">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-[90px]" />

      <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/5 blur-[90px]" />

      <div className="relative p-4 sm:p-6 lg:p-7">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                <Trophy className="h-5 w-5 text-primary" />
              </div>

              <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                Level Progress
              </h2>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Keep participating in the ESDS ecosystem to earn XP and unlock
              exclusive rewards.
            </p>
          </div>

          {/* Current Level */}
          <div className="flex items-center gap-3 self-start rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 sm:self-auto">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Star className="h-6 w-6 fill-primary/20 text-primary" />

              <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-yellow-500" />
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Current Level
              </p>

              <p className="mt-0.5 text-xl font-bold">
                Level {currentLevel}
              </p>
            </div>
          </div>
        </div>

        {/* XP Summary */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-500" />

              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Total Experience
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {currentXP.toLocaleString("en-US")}
              </h3>

              <span className="text-sm font-semibold text-primary">
                XP
              </span>
            </div>
          </div>

          {/* Current Status */}
          <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition-colors dark:border-slate-800/60 dark:bg-[#131823] sm:min-w-[180px]">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Current Status
              </p>

              <p className="mt-1 text-lg font-bold">
                Level {currentLevel}
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <ArrowUpRight className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-foreground sm:text-sm">
              Level Progress
            </span>

            <span className="text-xs font-medium text-muted-foreground">
              XP threshold not configured
            </span>
          </div>

          {/* Progress Bar */}
          <div
            className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-[#131823]"
            role="progressbar"
            aria-valuenow={0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Level progress unavailable"
          >
            <div className="h-full w-0 rounded-full bg-gradient-to-r from-primary via-primary/80 to-blue-500" />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {currentXP.toLocaleString("en-US")} XP earned
            </span>

            <span>Next level requirement not configured</span>
          </div>
        </div>

        {/* Bottom Information */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Total XP */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Zap className="h-4 w-4 text-yellow-500" />

              <span className="text-xs font-medium">
                Total XP
              </span>
            </div>

            <p className="mt-2 text-xl font-bold">
              {currentXP.toLocaleString("en-US")}

              <span className="ml-1 text-xs font-medium text-muted-foreground">
                XP
              </span>
            </p>
          </div>

          {/* Current Level */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4 text-primary" />

              <span className="text-xs font-medium">
                Current Level
              </span>
            </div>

            <p className="mt-2 text-xl font-bold">
              {currentLevel}
            </p>
          </div>

          {/* Next Milestone */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 transition-colors hover:bg-primary/10">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="h-4 w-4 text-purple-500" />

              <span className="text-xs font-medium">
                Next Milestone
              </span>
            </div>

            <p className="mt-2 text-sm font-bold">
              Level {currentLevel + 1}
            </p>

            <p className="mt-1 text-[11px] text-muted-foreground">
              Level requirements are not configured yet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}