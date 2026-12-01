"use client";

import { Orbitron } from "next/font/google";
import {
  Trophy,
  Zap,
  Gift,
  Medal,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Users,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface RewardsOverviewProps {
  summary: {
    totalXP: number;
    level: number;
    achievementsUnlocked: number;
    rank: number | null;
    participants: number;
  };
}

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("en-US").format(
    Number.isFinite(value) ? Math.max(0, value) : 0
  );
};

export function RewardsOverview({ summary }: RewardsOverviewProps) {
  const totalXP = Math.max(0, Number(summary?.totalXP) || 0);
  const level = Math.max(1, Math.floor(Number(summary?.level) || 1));
  const achievementsUnlocked = Math.max(
    0,
    Number(summary?.achievementsUnlocked) || 0
  );
  const participants = Math.max(
    0,
    Number(summary?.participants) || 0
  );

  const rank =
    summary?.rank != null && Number(summary.rank) > 0
      ? Math.floor(Number(summary.rank))
      : null;

  const rewardsStats = [
    {
      title: "Total XP",
      value: formatNumber(totalXP),
      description: "Experience points earned",
      footer: `${formatNumber(totalXP)} XP`,
      footerLabel: "accumulated",
      icon: Zap,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/20",
      accent: "from-amber-500/10",
    },
    {
      title: "Current Level",
      value: `Level ${level}`,
      description: "Your current experience level",
      footer: `Level ${level}`,
      footerLabel: "current level",
      icon: Trophy,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
      accent: "from-blue-500/10",
    },
    {
      title: "Achievements",
      value: formatNumber(achievementsUnlocked),
      description: "Achievements successfully unlocked",
      footer: formatNumber(achievementsUnlocked),
      footerLabel: "unlocked",
      icon: Gift,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
      accent: "from-purple-500/10",
    },
    {
      title: "Leaderboard Rank",
      value: rank ? `#${formatNumber(rank)}` : "—",
      description: "Your global ranking position",
      footer: rank
        ? `${formatNumber(participants)}`
        : "Not ranked",
      footerLabel: rank
        ? "participants"
        : "earn XP to rank",
      icon: Medal,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20",
      accent: "from-emerald-500/10",
    },
  ];

  return (
    <section className={`${orbitron.className} w-full`}>
      {/* SECTION HEADER */}
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>

            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
              Rewards Overview
            </h2>
          </div>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Your rewards performance and achievements in the ESDS ecosystem.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-green-500" />

          <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">
            Your Rewards
          </span>
        </div>
      </div>

      {/* STATISTICS GRID */}
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:gap-4 xl:grid-cols-4">
        {rewardsStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="
                group relative min-w-0 overflow-hidden
                rounded-2xl border
                border-slate-200 dark:border-slate-800/60
                bg-white dark:bg-[#131823]
                p-4 sm:p-5
                text-slate-900 dark:text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:border-blue-500/40
                hover:bg-slate-50 dark:hover:bg-[#1a2130]
                hover:shadow-lg
              "
            >
              {/* BACKGROUND DECORATION */}
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${stat.accent} to-transparent opacity-70 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
              />

              {/* TOP SECTION */}
              <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                    {stat.title}
                  </p>

                  <h3 className="mt-3 truncate text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {stat.value}
                  </h3>

                  <p className="mt-1 min-h-[32px] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {stat.description}
                  </p>
                </div>

                {/* ICON */}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${stat.bgColor} ${stat.borderColor} transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12`}
                >
                  <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color}`} />
                </div>
              </div>

              {/* DIVIDER */}
              <div className="relative my-4 h-px bg-slate-200/80 dark:bg-slate-800/60" />

              {/* BOTTOM SECTION */}
              <div className="relative flex min-w-0 items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  <TrendingUp
                    className={`h-3.5 w-3.5 shrink-0 ${stat.color}`}
                  />

                  <span className={`truncate text-xs font-bold ${stat.color}`}>
                    {stat.footer}
                  </span>

                  <span className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {stat.footerLabel}
                  </span>
                </div>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* ADDITIONAL PARTICIPATION INFO */}
      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
            <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>

          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              ESDS Rewards Community
            </p>

            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Total registered participants in the leaderboard.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:justify-end">
          <span className="text-xl font-extrabold text-blue-600 dark:text-blue-400">
            {formatNumber(participants)}
          </span>

          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Participants
          </span>

          <ArrowUpRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
      </div>
    </section>
  );
}