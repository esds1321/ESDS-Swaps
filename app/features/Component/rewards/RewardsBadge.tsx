"use client";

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
} from "lucide-react";

interface UserAchievement {
  id: number | string;
  achievement_id: string;
  unlocked_at: string;
}

interface RewardsBadgeProps {
  achievements: UserAchievement[];
}

const badgeCatalog = [
  {
    id: "first_swap",
    name: "First Swap",
    description: "Complete your first swap",
    icon: Zap,
    rarity: "Common",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
    glowColor: "group-hover:shadow-yellow-500/10",
    aliases: ["first_swap", "first-swap", "firstswap"],
  },
  {
    id: "swap_master",
    name: "Swap Master",
    description: "Complete 100 successful swaps",
    icon: Trophy,
    rarity: "Epic",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    glowColor: "group-hover:shadow-purple-500/10",
    aliases: ["swap_master", "swap-master", "swapmaster"],
  },
  {
    id: "liquidity_provider",
    name: "Liquidity Provider",
    description: "Provide liquidity to a pool",
    icon: Droplets,
    rarity: "Rare",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    glowColor: "group-hover:shadow-blue-500/10",
    aliases: [
      "liquidity_provider",
      "liquidity-provider",
      "liquidityprovider",
    ],
  },
  {
    id: "community_member",
    name: "Community Member",
    description: "Join the ESDS ecosystem",
    icon: Users,
    rarity: "Common",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    glowColor: "group-hover:shadow-green-500/10",
    aliases: [
      "community_member",
      "community-member",
      "communitymember",
    ],
  },
  {
    id: "early_supporter",
    name: "Early Supporter",
    description: "Be one of the early ESDS users",
    icon: Rocket,
    rarity: "Legendary",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    glowColor: "group-hover:shadow-orange-500/10",
    aliases: [
      "early_supporter",
      "early-supporter",
      "early_supporter_badge",
    ],
  },
  {
    id: "xp_collector",
    name: "XP Collector",
    description: "Earn 10,000 experience points",
    icon: Star,
    rarity: "Rare",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    glowColor: "group-hover:shadow-pink-500/10",
    aliases: ["xp_collector", "xp-collector", "xpcollector"],
  },
];

const rarityStyles: Record<string, string> = {
  Common:
    "bg-slate-500/10 text-slate-500 border-slate-500/20",
  Rare:
    "bg-blue-500/10 text-blue-500 border-blue-500/20",
  Epic:
    "bg-purple-500/10 text-purple-500 border-purple-500/20",
  Legendary:
    "bg-orange-500/10 text-orange-500 border-orange-500/20",
};

function normalizeId(value: string) {
  return value.toLowerCase().trim().replace(/\s+/g, "_");
}

function formatAchievementName(value: string) {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function RewardsBadge({
  achievements,
}: RewardsBadgeProps) {
  const unlockedIds = new Set(
    achievements.map((item) =>
      normalizeId(item.achievement_id)
    )
  );

  const knownBadges = badgeCatalog.map((badge) => ({
    ...badge,
    unlocked: badge.aliases.some((alias) =>
      unlockedIds.has(normalizeId(alias))
    ),
  }));

  // Keep achievements from Supabase even if they are not in the catalog.
  const knownAliases = new Set(
    badgeCatalog.flatMap((badge) =>
      badge.aliases.map(normalizeId)
    )
  );

  const unknownBadges = achievements
    .filter(
      (item) =>
        !knownAliases.has(
          normalizeId(item.achievement_id)
        )
    )
    .map((item) => ({
      id: `custom-${item.id}`,
      name: formatAchievementName(
        item.achievement_id
      ),
      description: "ESDS achievement unlocked",
      icon: Award,
      rarity: "Common",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20",
      glowColor: "group-hover:shadow-primary/10",
      unlocked: true,
      unlockedAt: item.unlocked_at,
    }));

  const badges = [
    ...knownBadges,
    ...unknownBadges,
  ];

  const unlockedCount = badges.filter(
    (badge) => badge.unlocked
  ).length;

  const lockedCount =
    badges.length - unlockedCount;

  const completion =
    badges.length > 0
      ? (unlockedCount / badges.length) * 100
      : 0;

  return (
    <section className="w-full space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
              <Trophy className="h-5 w-5 text-primary" />
            </div>

            <h2 className="text-lg font-bold tracking-tight sm:text-xl">
              Achievements
            </h2>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Collect exclusive badges by completing activities in
            the ESDS ecosystem.
          </p>
        </div>

        {/* Achievement Counter */}
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors dark:border-slate-800/60 dark:bg-[#131823]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10">
            <ShieldCheck className="h-5 w-5 text-yellow-500" />
          </div>

          <div>
            <p className="text-lg font-bold">
              {unlockedCount}
              <span className="text-sm font-medium text-muted-foreground">
                {" "}
                / {badges.length}
              </span>
            </p>

            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Badges Unlocked
            </p>
          </div>
        </div>
      </div>

      {/* Collection Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors dark:border-slate-800/60 dark:bg-[#131823] sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Achievement Collection
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {unlockedCount} unlocked · {lockedCount} remaining
              </p>
            </div>
          </div>

          <div className="sm:min-w-[150px] sm:text-right">
            <p className="text-lg font-bold text-primary">
              {completion.toFixed(0)}%
            </p>

            <p className="text-[10px] text-muted-foreground">
              Collection completed
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-[#0b0e14]"
          role="progressbar"
          aria-label="Achievement collection progress"
          aria-valuenow={Math.round(completion)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-blue-500 transition-all duration-700"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {badges.map((badge) => {
          const Icon = badge.icon;

          return (
            <div
              key={badge.id}
              className={`group relative flex min-w-0 flex-col items-center overflow-hidden rounded-2xl border p-3 text-center transition-all duration-300 sm:p-4 ${
                badge.unlocked
                  ? `bg-white dark:bg-[#131823] ${badge.borderColor} hover:-translate-y-1 hover:shadow-xl ${badge.glowColor}`
                  : "border-slate-200 bg-slate-50 hover:border-primary/20 hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#0b0e14] dark:hover:border-primary/30 dark:hover:bg-[#1a2130]"
              }`}
            >
              {/* Glow */}
              {badge.unlocked && (
                <div
                  className={`pointer-events-none absolute -top-10 h-24 w-24 rounded-full ${badge.bgColor} opacity-60 blur-3xl transition-opacity group-hover:opacity-100`}
                />
              )}

              {/* Badge Icon */}
              <div
                className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 sm:h-[68px] sm:w-[68px] ${
                  badge.unlocked
                    ? `${badge.bgColor} ${badge.borderColor}`
                    : "border-slate-200 bg-white dark:border-slate-800/60 dark:bg-[#131823]"
                }`}
              >
                <Icon
                  className={`h-7 w-7 sm:h-8 sm:w-8 ${
                    badge.unlocked
                      ? badge.color
                      : "text-muted-foreground/60"
                  }`}
                />

                {/* Status */}
                <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-white dark:border-[#131823] dark:bg-[#0b0e14]">
                  {badge.unlocked ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : (
                    <Lock className="h-3 w-3 text-muted-foreground" />
                  )}
                </div>
              </div>

              {/* Badge Name */}
              <h3 className="mt-3 line-clamp-1 text-xs font-bold sm:text-sm">
                {badge.name}
              </h3>

              {/* Description */}
              <p className="mt-1 min-h-[34px] text-[10px] leading-relaxed text-muted-foreground sm:text-xs">
                {badge.description}
              </p>

              {/* Rarity */}
              <span
                className={`mt-3 rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${
                  rarityStyles[badge.rarity] ??
                  rarityStyles.Common
                }`}
              >
                {badge.rarity}
              </span>

              {/* Unlocked Status */}
              {badge.unlocked ? (
                <div className="mt-4 flex items-center gap-1 text-[10px] font-semibold text-green-500">
                  <CheckCircle2 className="h-3 w-3" />
                  Unlocked
                </div>
              ) : (
                <div className="mt-4 flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                  <Lock className="h-3 w-3" />
                  Locked
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Information */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors dark:border-slate-800/60 dark:bg-[#131823]">
        <Target className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

        <div>
          <p className="text-xs font-semibold">
            Keep collecting achievements
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
            Complete swaps, provide liquidity, and participate in
            the ESDS community to unlock more exclusive badges.
          </p>
        </div>
      </div>
    </section>
  );
}