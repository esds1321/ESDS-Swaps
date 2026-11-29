"use client";

import {
  Trophy,
  Zap,
  Gift,
  Medal,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

interface RewardsOverviewProps {
  summary: {
    totalXP: number;
    level: number;
    achievementsUnlocked: number;
    rank: number | null;
    participants: number;
  };
}

export function RewardsOverview({ summary }: RewardsOverviewProps) {
  const rewardsStats = [
    {
      title: "Total XP",
      value: summary.totalXP.toLocaleString("en-US"),
      description: "Experience points earned",
      icon: Zap,
      trend: `${summary.totalXP.toLocaleString("en-US")} XP`,
      trendLabel: "earned so far",
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/20",
    },
    {
      title: "Current Level",
      value: `Level ${summary.level}`,
      description: "Your current level",
      icon: Trophy,
      trend: `Level ${summary.level}`,
      trendLabel: "current level",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
    },
    {
      title: "Rewards Earned",
      value: summary.achievementsUnlocked.toLocaleString("en-US"),
      description: "Achievements unlocked",
      icon: Gift,
      trend: `${summary.achievementsUnlocked}`,
      trendLabel: "unlocked",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
    },
    {
      title: "Leaderboard Rank",
      value: summary.rank ? `#${summary.rank}` : "—",
      description: "Global ranking",
      icon: Medal,
      trend: summary.rank
        ? `${summary.participants.toLocaleString("en-US")} users`
        : "Not ranked",
      trendLabel: summary.rank
        ? "participants"
        : "earn XP to rank",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20",
    },
  ];

  return (
    <section className="w-full">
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
                hover:border-primary/30
                hover:bg-slate-50 dark:hover:bg-[#1a2130]
                hover:shadow-lg
              "
            >
              {/* Background Decoration */}
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${stat.bgColor} opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-80`}
              />

              {/* Top Section */}
              <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-muted-foreground sm:text-sm">
                    {stat.title}
                  </p>

                  <h3 className="mt-3 truncate text-2xl font-bold tracking-tight sm:text-3xl">
                    {stat.value}
                  </h3>

                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </div>

                {/* Icon */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${stat.bgColor} ${stat.borderColor} transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12`}
                >
                  <Icon
                    className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color}`}
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="relative my-4 h-px bg-slate-200/80 dark:bg-slate-800/60" />

              {/* Bottom Section */}
              <div className="relative flex min-w-0 items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  <TrendingUp
                    className={`h-3.5 w-3.5 shrink-0 ${stat.color}`}
                  />

                  <span
                    className={`truncate text-xs font-semibold ${stat.color}`}
                  >
                    {stat.trend}
                  </span>

                  <span className="truncate text-xs text-muted-foreground">
                    {stat.trendLabel}
                  </span>
                </div>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}