
"use client";

import { useMemo, useState } from "react";

import {
  Zap,
  Gift,
  Users,
  Trophy,
  Droplets,
  Clock,
  History,
  TrendingUp,
  Filter,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Activity,
} from "lucide-react";

interface RewardHistoryItem {
  id: number | string;
  transaction_hash: string | null;
  chain_id: number | null;
  reward_type: string;
  xp_amount: number;
  description: string | null;
  created_at: string;
}

interface RewardsHistoryProps {
  history: RewardHistoryItem[];
}

const filters = [
  { label: "All Activities", value: "all" },
  { label: "Swaps", value: "swap" },
  { label: "Daily", value: "daily" },
  { label: "Referrals", value: "referral" },
  { label: "Achievements", value: "achievement" },
  { label: "Liquidity", value: "liquidity" },
];

const activityConfig: Record<
  string,
  {
    title: string;
    icon: typeof Zap;
    color: string;
    bgColor: string;
    borderColor: string;
  }
> = {
  swap: {
    title: "Swap Completed",
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
  },
  daily: {
    title: "Daily Activity Bonus",
    icon: Gift,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
  },
  referral: {
    title: "Referral Reward",
    icon: Users,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
  },
  achievement: {
    title: "Achievement Unlocked",
    icon: Trophy,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
  },
  liquidity: {
    title: "Liquidity Provided",
    icon: Droplets,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
};

function normalizeType(type: string) {
  return type.toLowerCase().trim().replace(/[\s-]+/g, "_");
}

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "--:--";
  }

  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function formatActivityTitle(type: string) {
  const config = activityConfig[type];

  if (config) return config.title;

  return (
    type.replace(/[_-]+/g, " ").replace(/\b\w/g, (char) =>
      char.toUpperCase()
    ) || "Reward Activity"
  );
}

function getActivityConfig(type: string) {
  return (
    activityConfig[type] ?? {
      title: formatActivityTitle(type),
      icon: Activity,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20",
    }
  );
}

export function RewardsHistory({ history }: RewardsHistoryProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(5);

  const filteredHistory = useMemo(() => {
    if (activeFilter === "all") {
      return history;
    }

    return history.filter(
      (item) => normalizeType(item.reward_type) === activeFilter
    );
  }, [history, activeFilter]);

  const visibleHistory = filteredHistory.slice(0, visibleCount);

  const totalXP = history.reduce(
    (total, item) => total + Number(item.xp_amount || 0),
    0
  );

  const averageXP =
    history.length > 0 ? Math.round(totalXP / history.length) : 0;

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800/60 dark:bg-[#0b0e14]">
      {/* Header */}
      <div className="border-b border-slate-200 p-4 dark:border-slate-800/60 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                <History className="h-5 w-5 text-primary" />
              </div>

              <h2 className="text-lg font-bold tracking-tight">
                Reward History
              </h2>
            </div>

            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              Track your XP earnings and recent activities.
            </p>
          </div>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800/60 dark:bg-[#131823]">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
        </div>

        {/* Summary */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800/60 dark:bg-[#131823]">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Zap className="h-4 w-4 text-yellow-500" />

              <span className="text-[10px] font-medium sm:text-xs">
                XP in Recent History
              </span>
            </div>

            <p className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
              +{totalXP.toLocaleString("en-US")}
              <span className="ml-1 text-xs font-semibold text-primary">
                XP
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800/60 dark:bg-[#131823]">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-green-500" />

              <span className="text-[10px] font-medium sm:text-xs">
                Average per Activity
              </span>
            </div>

            <p className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
              {averageXP.toLocaleString("en-US")}
              <span className="ml-1 text-xs font-semibold text-primary">
                XP
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800/60 sm:px-5">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 shrink-0 text-muted-foreground" />

          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 scrollbar-none">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.value);
                    setVisibleCount(5);
                  }}
                  className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-semibold transition-all sm:text-xs ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-slate-200 bg-white text-muted-foreground hover:bg-slate-100 hover:text-foreground dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Activity Header */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-5">
        <div>
          <h3 className="text-sm font-semibold">Recent Activities</h3>

          <p className="mt-0.5 text-[10px] text-muted-foreground">
            {filteredHistory.length} activities found
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-medium text-green-500">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          Database records
        </div>
      </div>

      {/* History List */}
      <div className="divide-y divide-slate-200 dark:divide-slate-800/60">
        {visibleHistory.length > 0 ? (
          visibleHistory.map((item) => {
            const type = normalizeType(item.reward_type);
            const config = getActivityConfig(type);
            const Icon = config.icon;
            const xp = Number(item.xp_amount || 0);

            return (
              <div
                key={item.id}
                className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-[#131823] sm:px-5"
              >
                {/* Activity Icon */}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${config.bgColor} ${config.borderColor} transition-transform duration-300 group-hover:scale-105`}
                >
                  <Icon className={`h-5 w-5 ${config.color}`} />
                </div>

                {/* Information */}
                <div className="min-w-0 flex-1">
                  <div className="flex min-w-0 items-center gap-2">
                    <h4 className="truncate text-xs font-semibold sm:text-sm">
                      {formatActivityTitle(type)}
                    </h4>

                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-500" />
                  </div>

                  <p className="mt-1 truncate text-[10px] text-muted-foreground sm:text-xs">
                    {item.description || "Reward transaction recorded"}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[10px] text-muted-foreground">
                      {formatDate(item.created_at)}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />

                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatTime(item.created_at)}
                    </span>
                  </div>

                  {item.transaction_hash && (
                    <p className="mt-1 truncate text-[9px] text-muted-foreground">
                      TX: {item.transaction_hash}
                    </p>
                  )}
                </div>

                {/* XP & Status */}
                <div className="shrink-0 text-right">
                  <p
                    className={`text-sm font-bold sm:text-base ${
                      xp >= 0 ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {xp >= 0 ? "+" : ""}
                    {xp.toLocaleString("en-US")}
                  </p>

                  <p className="text-[9px] font-semibold text-green-500/80">
                    XP EARNED
                  </p>

                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-1 text-[9px] font-semibold text-green-500">
                    <CheckCircle2 className="h-3 w-3" />
                    Recorded
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 dark:bg-[#131823]">
              <History className="h-6 w-6 text-muted-foreground" />
            </div>

            <h3 className="mt-4 text-sm font-semibold">
              {history.length === 0
                ? "No reward history yet"
                : "No activities found"}
            </h3>

            <p className="mt-1 max-w-[240px] text-xs leading-relaxed text-muted-foreground">
              {history.length === 0
                ? "Your verified reward transactions will appear here when you start earning XP."
                : "There are no reward activities in this category yet."}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-slate-200 p-4 dark:border-slate-800/60 sm:px-5">
        {visibleCount < filteredHistory.length ? (
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 5)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-xs font-semibold transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130] sm:text-sm"
          >
            Load More History
            <ChevronDown className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex items-center justify-center gap-2 py-1 text-[10px] text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5" />
            You are all caught up
          </div>
        )}
      </div>
    </section>
  );
}
