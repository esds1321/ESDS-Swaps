"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import type { LucideIcon } from "lucide-react";

import {
  Trophy,
  Zap,
  Droplets,
  Users,
  Star,
  Rocket,
  Lock,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Target,
  Award,
  Crown,
  Search,
  Medal,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface UserAchievement {
  id: number | string;
  achievement_id: string;
  unlocked_at: string;
}

interface RewardsBadgeProps {
  achievements: UserAchievement[];
}

type Rarity = "Common" | "Rare" | "Epic" | "Legendary";

interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  rarity: Rarity;
  color: string;
  bgColor: string;
  borderColor: string;
  aliases: string[];
}

interface DisplayBadge extends BadgeDefinition {
  unlocked: boolean;
  unlockedAt?: string;
}

const badgeCatalog: BadgeDefinition[] = [
  {
    id: "first_swap",
    name: "First Swap",
    description: "Complete your first successful swap.",
    icon: Zap,
    rarity: "Common",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/25",
    aliases: ["first_swap", "first-swap", "firstswap"],
  },
  {
    id: "swap_master",
    name: "Swap Master",
    description: "Complete 100 successful swaps.",
    icon: Trophy,
    rarity: "Epic",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/25",
    aliases: ["swap_master", "swap-master", "swapmaster"],
  },
  {
    id: "liquidity_provider",
    name: "Liquidity Provider",
    description: "Provide liquidity to an eligible pool.",
    icon: Droplets,
    rarity: "Rare",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/25",
    aliases: [
      "liquidity_provider",
      "liquidity-provider",
      "liquidityprovider",
    ],
  },
  {
    id: "community_member",
    name: "Community Member",
    description: "Become part of the ESDS ecosystem.",
    icon: Users,
    rarity: "Common",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/25",
    aliases: [
      "community_member",
      "community-member",
      "communitymember",
    ],
  },
  {
    id: "early_supporter",
    name: "Early Supporter",
    description: "Be among the early ESDS ecosystem users.",
    icon: Rocket,
    rarity: "Legendary",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/25",
    aliases: [
      "early_supporter",
      "early-supporter",
      "early_supporter_badge",
    ],
  },
  {
    id: "xp_collector",
    name: "XP Collector",
    description: "Earn 10,000 experience points.",
    icon: Star,
    rarity: "Rare",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/25",
    aliases: [
      "xp_collector",
      "xp-collector",
      "xpcollector",
    ],
  },
];

const rarityStyles: Record<Rarity, string> = {
  Common:
    "border-slate-500/20 bg-slate-500/10 text-slate-500 dark:text-slate-400",
  Rare:
    "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Epic:
    "border-purple-500/20 bg-purple-500/10 text-purple-600 dark:text-purple-400",
  Legendary:
    "border-orange-500/20 bg-orange-500/10 text-orange-600 dark:text-orange-400",
};

const rarityOrder: Record<Rarity, number> = {
  Common: 1,
  Rare: 2,
  Epic: 3,
  Legendary: 4,
};

function normalizeId(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, "_");
}

function formatAchievementName(value: string) {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatUnlockDate(value?: string) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function RewardsBadge({ achievements }: RewardsBadgeProps) {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "unlocked" | "locked"
  >("all");

  const [searchQuery, setSearchQuery] = useState("");

  const safeAchievements = useMemo(
    () => (Array.isArray(achievements) ? achievements : []),
    [achievements]
  );

  // --------------------------------------------------
  // MATCH SUPABASE ACHIEVEMENTS
  // --------------------------------------------------

  const badges = useMemo<DisplayBadge[]>(() => {
    const unlockedMap = new Map<string, UserAchievement>();

    safeAchievements.forEach((item) => {
      const normalized = normalizeId(item.achievement_id);

      if (!unlockedMap.has(normalized)) {
        unlockedMap.set(normalized, item);
      }
    });

    const knownAliases = new Set(
      badgeCatalog.flatMap((badge) =>
        badge.aliases.map(normalizeId)
      )
    );

    const knownBadges: DisplayBadge[] = badgeCatalog.map((badge) => {
      const matchedAchievement = badge.aliases
        .map((alias) => unlockedMap.get(normalizeId(alias)))
        .find(Boolean);

      return {
        ...badge,
        unlocked: Boolean(matchedAchievement),
        unlockedAt: matchedAchievement?.unlocked_at,
      };
    });

    // Keep achievements that are not in the catalog.
    const unknownBadges: DisplayBadge[] = [];

    safeAchievements.forEach((item) => {
      const normalized = normalizeId(item.achievement_id);

      if (knownAliases.has(normalized)) {
        return;
      }

      if (
        unknownBadges.some(
          (badge) => badge.id === `custom-${normalized}`
        )
      ) {
        return;
      }

      unknownBadges.push({
        id: `custom-${normalized}`,
        name: formatAchievementName(item.achievement_id),
        description: "An exclusive ESDS achievement.",
        icon: Award,
        rarity: "Common",
        color: "text-blue-600 dark:text-blue-400",
        bgColor: "bg-blue-500/10",
        borderColor: "border-blue-500/25",
        aliases: [normalized],
        unlocked: true,
        unlockedAt: item.unlocked_at,
      });
    });

    return [...knownBadges, ...unknownBadges];
  }, [safeAchievements]);

  // --------------------------------------------------
  // SUMMARY
  // --------------------------------------------------

  const unlockedCount = badges.filter((badge) => badge.unlocked).length;
  const lockedCount = badges.length - unlockedCount;
  const completion =
    badges.length > 0 ? (unlockedCount / badges.length) * 100 : 0;

  const legendaryCount = badges.filter(
    (badge) => badge.unlocked && badge.rarity === "Legendary"
  ).length;

  // --------------------------------------------------
  // FILTER + SEARCH
  // --------------------------------------------------

  const filteredBadges = useMemo(() => {
    let result = [...badges];

    if (activeFilter === "unlocked") {
      result = result.filter((badge) => badge.unlocked);
    }

    if (activeFilter === "locked") {
      result = result.filter((badge) => !badge.unlocked);
    }

    const query = searchQuery.trim().toLowerCase();

    if (query) {
      result = result.filter((badge) => {
        return (
          badge.name.toLowerCase().includes(query) ||
          badge.description.toLowerCase().includes(query) ||
          badge.rarity.toLowerCase().includes(query)
        );
      });
    }

    return result.sort((a, b) => {
      if (a.unlocked !== b.unlocked) {
        return a.unlocked ? -1 : 1;
      }

      return rarityOrder[b.rarity] - rarityOrder[a.rarity];
    });
  }, [badges, activeFilter, searchQuery]);

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section className={`${orbitron.className} w-full space-y-5`}>
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
              <Trophy className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                Achievements
              </h2>

              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Your ESDS badge collection
              </p>
            </div>
          </div>

          <p className="mt-3 max-w-lg text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
            Complete activities, explore the ecosystem, and collect exclusive
            achievement badges.
          </p>
        </div>

        {/* BADGE COUNTER */}
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800/70 dark:bg-[#131823]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10">
            <ShieldCheck className="h-5 w-5 text-yellow-500" />
          </div>

          <div>
            <p className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {unlockedCount}
              <span className="ml-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                / {badges.length}
              </span>
            </p>

            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Badges Unlocked
            </p>
          </div>
        </div>
      </div>

      {/* COLLECTION PROGRESS */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800/70 dark:bg-[#0f131c] sm:p-5">
        <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Collection Progress
                </h3>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {unlockedCount} unlocked · {lockedCount} remaining
                </p>
              </div>
            </div>

            <div className="sm:text-right">
              <p className="text-2xl font-bold tracking-tight text-blue-600 dark:text-blue-400">
                {completion.toFixed(0)}%
              </p>

              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                Collection completed
              </p>
            </div>
          </div>

          {/* PROGRESS BAR */}
          <div
            className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-[#080b11]"
            role="progressbar"
            aria-label="Achievement collection progress"
            aria-valuenow={Math.round(completion)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-700"
              style={{ width: `${completion}%` }}
            />
          </div>

          {/* MINI STATS */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800/70 dark:bg-[#131823]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 sm:text-[10px]">
                  Unlocked
                </span>
              </div>

              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {unlockedCount}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800/70 dark:bg-[#131823]">
              <div className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-slate-400" />
                <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 sm:text-[10px]">
                  Locked
                </span>
              </div>

              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {lockedCount}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800/70 dark:bg-[#131823]">
              <div className="flex items-center gap-1.5">
                <Crown className="h-3.5 w-3.5 text-orange-500" />
                <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 sm:text-[10px]">
                  Legendary
                </span>
              </div>

              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {legendaryCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {(
            [
              { label: "All", value: "all" },
              { label: "Unlocked", value: "unlocked" },
              { label: "Locked", value: "locked" },
            ] as const
          ).map((filter) => {
            const active = activeFilter === filter.value;
            const count =
              filter.value === "all"
                ? badges.length
                : filter.value === "unlocked"
                  ? unlockedCount
                  : lockedCount;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`
                  flex items-center gap-1.5 rounded-lg border
                  px-3 py-2 text-[10px] font-semibold
                  transition-all sm:text-xs
                  ${
                    active
                      ? "border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-500/40 hover:text-slate-900 dark:border-slate-800/70 dark:bg-[#131823] dark:text-slate-300 dark:hover:bg-[#1a2130] dark:hover:text-white"
                  }
                `}
              >
                {filter.label}

                <span
                  className={`rounded-md px-1.5 py-0.5 text-[9px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* SEARCH */}
        <div className="relative w-full sm:max-w-[220px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search badges..."
            aria-label="Search achievements"
            className="
              h-10 w-full rounded-xl border
              border-slate-200 bg-white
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

      {/* BADGE GRID */}
      {filteredBadges.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {filteredBadges.map((badge) => {
            const Icon = badge.icon;
            const unlockedDate = formatUnlockDate(badge.unlockedAt);

            return (
              <div
                key={badge.id}
                className={`
                  group relative flex min-w-0 flex-col
                  items-center overflow-hidden rounded-2xl
                  border p-3 text-center
                  transition-all duration-300 sm:p-4
                  ${
                    badge.unlocked
                      ? `border-slate-200 bg-white shadow-sm hover:-translate-y-1 hover:shadow-lg dark:border-slate-800/70 dark:bg-[#131823]`
                      : "border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800/70 dark:bg-[#0b0e14] dark:hover:border-slate-700"
                  }
                `}
              >
                {/* BACKGROUND GLOW */}
                {badge.unlocked && (
                  <div
                    className={`pointer-events-none absolute -top-12 h-28 w-28 rounded-full ${badge.bgColor} opacity-40 blur-3xl transition-opacity group-hover:opacity-80`}
                  />
                )}

                {/* BADGE ICON */}
                <div
                  className={`
                    relative mt-1 flex h-16 w-16
                    items-center justify-center rounded-2xl
                    border transition-transform duration-300
                    group-hover:scale-105 sm:h-[72px] sm:w-[72px]
                    ${
                      badge.unlocked
                        ? `${badge.bgColor} ${badge.borderColor}`
                        : "border-slate-200 bg-white dark:border-slate-800/70 dark:bg-[#131823]"
                    }
                  `}
                >
                  <Icon
                    className={`
                      h-8 w-8 transition-all sm:h-9 sm:w-9
                      ${
                        badge.unlocked
                          ? badge.color
                          : "text-slate-400 opacity-50 grayscale"
                      }
                    `}
                  />

                  {/* STATUS ICON */}
                  <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-white dark:border-[#131823] dark:bg-[#0b0e14]">
                    {badge.unlocked ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <Lock className="h-3 w-3 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* NAME */}
                <h3 className="mt-4 line-clamp-1 w-full text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                  {badge.name}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-1 min-h-[38px] text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 sm:text-[11px]">
                  {badge.description}
                </p>

                {/* RARITY */}
                <span
                  className={`
                    mt-3 inline-flex items-center gap-1
                    rounded-full border px-2.5 py-1
                    text-[9px] font-bold uppercase tracking-wider
                    ${rarityStyles[badge.rarity]}
                  `}
                >
                  {badge.rarity === "Legendary" && (
                    <Crown className="h-3 w-3" />
                  )}

                  {badge.rarity === "Epic" && (
                    <Sparkles className="h-3 w-3" />
                  )}

                  {badge.rarity === "Rare" && (
                    <Medal className="h-3 w-3" />
                  )}

                  {badge.rarity}
                </span>

                {/* STATUS */}
                <div className="mt-4 flex min-h-[28px] flex-col items-center justify-center">
                  {badge.unlocked ? (
                    <>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-green-500">
                        <CheckCircle2 className="h-3 w-3" />
                        Unlocked
                      </div>

                      {unlockedDate && (
                        <span className="mt-1 text-[9px] text-slate-500 dark:text-slate-400">
                          {unlockedDate}
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                      <Lock className="h-3 w-3" />
                      Not unlocked
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 px-4 py-12 text-center dark:border-slate-800/70">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800/70 dark:bg-[#131823]">
            <Search className="h-6 w-6 text-slate-400" />
          </div>

          <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
            No badges found
          </h3>

          <p className="mt-1 max-w-[250px] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Try another search or change your achievement filter.
          </p>

          <button
            type="button"
            onClick={() => {
              setActiveFilter("all");
              setSearchQuery("");
            }}
            className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-[#1a2130]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* FOOTER */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-[#131823]">
        <Target className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />

        <div>
          <p className="text-xs font-bold text-slate-900 dark:text-white">
            Keep building your collection
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            Complete swaps, provide liquidity, earn XP, and participate in the
            ESDS community to unlock more achievements.
          </p>
        </div>
      </div>
    </section>
  );
}