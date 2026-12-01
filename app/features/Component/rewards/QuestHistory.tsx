"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import type { LucideIcon } from "lucide-react";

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
  Search,
  ExternalLink,
  CalendarDays,
  Check,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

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

type FilterCategory =
  | "all"
  | "swap"
  | "daily"
  | "referral"
  | "achievement"
  | "liquidity";

interface ActivityConfig {
  title: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
}

const filters: { label: string; value: FilterCategory }[] = [
  { label: "All Activities", value: "all" },
  { label: "Swaps", value: "swap" },
  { label: "Daily", value: "daily" },
  { label: "Referrals", value: "referral" },
  { label: "Achievements", value: "achievement" },
  { label: "Liquidity", value: "liquidity" },
];

const activityConfig: Record<
  Exclude<FilterCategory, "all">,
  ActivityConfig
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
  return type
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, "_");
}

function getCategory(type: string): string {
  const normalized = normalizeType(type);

  if (normalized.includes("swap") || normalized.includes("trade")) {
    return "swap";
  }

  if (
    normalized.includes("daily") ||
    normalized.includes("check_in") ||
    normalized.includes("checkin") ||
    normalized.includes("streak")
  ) {
    return "daily";
  }

  if (normalized.includes("referral") || normalized.includes("refer")) {
    return "referral";
  }

  if (
    normalized.includes("achievement") ||
    normalized.includes("badge")
  ) {
    return "achievement";
  }

  if (
    normalized.includes("liquidity") ||
    normalized.includes("provide_liquidity") ||
    normalized.includes("add_liquidity")
  ) {
    return "liquidity";
  }

  return normalized;
}

function formatActivityTitle(type: string) {
  const category = getCategory(type) as Exclude<FilterCategory, "all">;

  if (activityConfig[category]) {
    return activityConfig[category].title;
  }

  return (
    type
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase()) ||
    "Reward Activity"
  );
}

function getActivityConfig(type: string): ActivityConfig {
  const category = getCategory(type) as Exclude<FilterCategory, "all">;

  return (
    activityConfig[category] ?? {
      title: formatActivityTitle(type),
      icon: Activity,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
    }
  );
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

function formatFullDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatXP(value: number) {
  return Number(value || 0).toLocaleString("en-US");
}

function groupByDate(items: RewardHistoryItem[]) {
  const groups: Record<string, RewardHistoryItem[]> = {};

  for (const item of items) {
    const date = new Date(item.created_at);

    const key = Number.isNaN(date.getTime())
      ? "unknown"
      : date.toISOString().slice(0, 10);

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(item);
  }

  return Object.entries(groups).sort(([a], [b]) => {
    if (a === "unknown") return 1;
    if (b === "unknown") return -1;

    return b.localeCompare(a);
  });
}

export function RewardsHistory({ history }: RewardsHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [visibleCount, setVisibleCount] = useState(8);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | number | null>(null);

  const safeHistory = useMemo(
    () => (Array.isArray(history) ? history : []),
    [history]
  );

  // --------------------------------------------------
  // SUMMARY
  // --------------------------------------------------

  const totalXP = useMemo(
    () =>
      safeHistory.reduce(
        (total, item) => total + Number(item.xp_amount || 0),
        0
      ),
    [safeHistory]
  );

  const averageXP =
    safeHistory.length > 0
      ? Math.round(totalXP / safeHistory.length)
      : 0;

  // --------------------------------------------------
  // FILTER COUNTS
  // --------------------------------------------------

  const filterCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      all: safeHistory.length,
      swap: 0,
      daily: 0,
      referral: 0,
      achievement: 0,
      liquidity: 0,
    };

    safeHistory.forEach((item) => {
      const category = getCategory(item.reward_type) as FilterCategory;

      if (category !== "all" && category in counts) {
        counts[category]++;
      }
    });

    return counts;
  }, [safeHistory]);

  // --------------------------------------------------
  // FILTER + SEARCH
  // --------------------------------------------------

  const filteredHistory = useMemo(() => {
    let result = [...safeHistory];

    if (activeFilter !== "all") {
      result = result.filter(
        (item) => getCategory(item.reward_type) === activeFilter
      );
    }

    const query = searchQuery.trim().toLowerCase();

    if (query) {
      result = result.filter((item) => {
        const searchable = [
          item.reward_type,
          item.description,
          item.transaction_hash,
          item.chain_id?.toString(),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchable.includes(query);
      });
    }

    return result.sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();

      return (
        (Number.isNaN(dateB) ? 0 : dateB) -
        (Number.isNaN(dateA) ? 0 : dateA)
      );
    });
  }, [safeHistory, activeFilter, searchQuery]);

  const visibleHistory = filteredHistory.slice(0, visibleCount);

  const groupedHistory = useMemo(
    () => groupByDate(visibleHistory),
    [visibleHistory]
  );

  const handleCopyHash = async (
    id: string | number,
    hash: string
  ) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(hash);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = hash;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1500);
    } catch (error) {
      console.error("Copy transaction hash failed:", error);
    }
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section className={`${orbitron.className} w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800/70 dark:bg-[#0b0e14]`}>
      {/* HEADER */}
      <div className="relative overflow-hidden border-b border-slate-200 p-4 dark:border-slate-800/70 sm:p-6">
        <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
              <History className="h-5 w-5 text-blue-500" />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                Quest History
              </h2>

              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Your rewards activity and XP records
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/5 px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            <span className="text-[10px] font-semibold text-green-600 dark:text-green-400">
              Live Records
            </span>
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800/70 dark:bg-[#131823] sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Zap className="h-4 w-4 text-yellow-500" />
                <span className="text-[10px] font-medium sm:text-xs">
                  Total XP Earned
                </span>
              </div>

              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>

            <div className="mt-3 flex items-baseline gap-1.5">
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {formatXP(totalXP)}
              </p>

              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                XP
              </span>
            </div>

            <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
              Across all recorded activities
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800/70 dark:bg-[#131823] sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Activity className="h-4 w-4 text-blue-500" />
                <span className="text-[10px] font-medium sm:text-xs">
                  Total Activities
                </span>
              </div>

              <Sparkles className="h-4 w-4 text-blue-500" />
            </div>

            <div className="mt-3 flex items-baseline gap-1.5">
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {formatXP(safeHistory.length)}
              </p>

              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Records
              </span>
            </div>

            <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
              {formatXP(averageXP)} XP average per activity
            </p>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="border-b border-slate-200 px-4 py-4 dark:border-slate-800/70 sm:px-6">
        <div className="mb-3 flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-500 dark:text-slate-400" />

          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Activity Categories
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;
            const count = filterCounts[filter.value] ?? 0;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.value);
                  setVisibleCount(8);
                }}
                className={`
                  flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2
                  text-[11px] font-semibold transition-all sm:text-xs
                  ${
                    isActive
                      ? "border-blue-600 bg-blue-600 text-white shadow-sm dark:border-blue-500 dark:bg-blue-500"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 hover:text-slate-900 dark:border-slate-800/70 dark:bg-[#131823] dark:text-slate-300 dark:hover:bg-[#1a2130] dark:hover:text-white"
                  }
                `}
              >
                {filter.label}

                <span
                  className={`
                    rounded-md px-1.5 py-0.5 text-[9px]
                    ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                    }
                  `}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVITY TOOLBAR */}
      <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Recent Activities
          </h3>

          <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
            Showing {visibleHistory.length} of{" "}
            {filteredHistory.length} activities
          </p>
        </div>

        <div className="relative w-full sm:max-w-[230px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setVisibleCount(8);
            }}
            placeholder="Search activities..."
            aria-label="Search quest history"
            className="
              h-10 w-full rounded-xl border
              border-slate-200 bg-slate-50
              pl-9 pr-3 text-xs text-slate-900
              outline-none transition-colors
              placeholder:text-slate-400
              focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10
              dark:border-slate-800/70 dark:bg-[#131823]
              dark:text-white
            "
          />
        </div>
      </div>

      {/* HISTORY LIST */}
      <div className="px-4 pb-4 sm:px-6">
        {groupedHistory.length > 0 ? (
          <div className="space-y-5">
            {groupedHistory.map(([dateKey, items]) => (
              <div key={dateKey}>
                {/* DATE GROUP */}
                <div className="mb-2 flex items-center gap-2">
                  <CalendarDays className="h-3.5 w-3.5 text-slate-400" />

                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {dateKey === "unknown"
                      ? "Unknown Date"
                      : formatFullDate(`${dateKey}T12:00:00`)}
                  </p>

                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800/70" />

                  <span className="text-[9px] text-slate-500 dark:text-slate-400">
                    {items.length}{" "}
                    {items.length === 1 ? "activity" : "activities"}
                  </span>
                </div>

                {/* ACTIVITY ITEMS */}
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800/70">
                  {items.map((item) => {
                    const config = getActivityConfig(item.reward_type);
                    const Icon = config.icon;
                    const xp = Number(item.xp_amount || 0);
                    const isCopied = copiedId === item.id;

                    return (
                      <div
                        key={item.id}
                        className="
                          group flex items-center gap-3
                          border-b border-slate-200
                          bg-white p-3.5 transition-colors
                          last:border-b-0
                          hover:bg-slate-50
                          dark:border-slate-800/70
                          dark:bg-[#0f131c]
                          dark:hover:bg-[#151b27]
                          sm:gap-4 sm:p-4
                        "
                      >
                        {/* ICON */}
                        <div
                          className={`
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-xl border
                            ${config.bgColor}
                            ${config.borderColor}
                            transition-transform
                            group-hover:scale-105
                            sm:h-11 sm:w-11
                          `}
                        >
                          <Icon className={`h-5 w-5 ${config.color}`} />
                        </div>

                        {/* ACTIVITY INFORMATION */}
                        <div className="min-w-0 flex-1">
                          <div className="flex min-w-0 items-center gap-1.5">
                            <h4 className="truncate text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                              {formatActivityTitle(item.reward_type)}
                            </h4>

                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-500" />
                          </div>

                          <p className="mt-1 truncate text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">
                            {item.description ||
                              "Reward transaction recorded"}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="flex items-center gap-1 text-[9px] text-slate-500 dark:text-slate-400 sm:text-[10px]">
                              <Clock className="h-3 w-3" />
                              {formatTime(item.created_at)}
                            </span>

                            {item.chain_id && (
                              <>
                                <span className="h-1 w-1 rounded-full bg-slate-400/50" />

                                <span className="text-[9px] text-slate-500 dark:text-slate-400 sm:text-[10px]">
                                  Chain ID: {item.chain_id}
                                </span>
                              </>
                            )}
                          </div>

                          {item.transaction_hash && (
                            <button
                              type="button"
                              onClick={() =>
                                void handleCopyHash(
                                  item.id,
                                  item.transaction_hash!
                                )
                              }
                              title="Copy transaction hash"
                              className="
                                mt-2 flex max-w-full
                                items-center gap-1.5
                                text-[9px] text-slate-500
                                transition-colors
                                hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 sm:text-[10px]
                              "
                            >
                              <span className="truncate font-mono">
                                TX:{" "}
                                {item.transaction_hash.slice(0, 10)}
                                ...
                                {item.transaction_hash.slice(-6)}
                              </span>

                              {isCopied ? (
                                <Check className="h-3 w-3 shrink-0 text-green-500" />
                              ) : (
                                <ExternalLink className="h-3 w-3 shrink-0" />
                              )}
                            </button>
                          )}
                        </div>

                        {/* XP */}
                        <div className="shrink-0 text-right">
                          <p
                            className={`text-sm font-bold tracking-tight sm:text-base ${
                              xp >= 0 ? "text-green-500" : "text-red-500"
                            }`}
                          >
                            {xp >= 0 ? "+" : ""}
                            {formatXP(xp)}
                          </p>

                          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            XP
                          </p>

                          <div className="mt-1.5 flex items-center justify-end gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

                            <span className="text-[9px] font-medium text-green-600 dark:text-green-400">
                              Recorded
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 px-4 py-14 text-center dark:border-slate-800/70">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800/70 dark:bg-[#131823]">
              {searchQuery ? (
                <Search className="h-6 w-6 text-slate-400" />
              ) : (
                <History className="h-6 w-6 text-slate-400" />
              )}
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
              {safeHistory.length === 0
                ? "No quest history yet"
                : searchQuery
                  ? "No matching activities"
                  : "No activities found"}
            </h3>

            <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {safeHistory.length === 0
                ? "Your XP rewards and completed quests will appear here once you start earning."
                : searchQuery
                  ? "Try another keyword or clear your search."
                  : "There are no activities in this category yet."}
            </p>

            {(searchQuery || activeFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("all");
                  setVisibleCount(8);
                }}
                className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-[#1a2130]"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="border-t border-slate-200 px-4 py-4 dark:border-slate-800/70 sm:px-6">
        {visibleCount < filteredHistory.length ? (
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 8)}
            className="
              flex w-full items-center justify-center gap-2
              rounded-xl border border-slate-200
              bg-slate-50 py-3 text-xs font-semibold
              text-slate-700 transition-all
              hover:border-blue-500/40 hover:bg-slate-100
              dark:border-slate-800/70 dark:bg-[#131823]
              dark:text-slate-200 dark:hover:bg-[#1a2130]
              sm:text-sm
            "
          >
            Load More History
            <ChevronDown className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex items-center justify-center gap-2 py-1 text-[10px] text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
            You are all caught up
          </div>
        )}
      </div>
    </section>
  );
}