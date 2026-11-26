"use client";

import {
  Trophy,
  Crown,
  Medal,
  TrendingUp,
  Wallet,
  Zap,
  ArrowUpRight,
  Users,
  Sparkles,
} from "lucide-react";

const leaderboard = [
  {
    rank: 1,
    address: "0x8A42...91F2",
    xp: 25480,
    level: 18,
    isCurrentUser: false,
  },
  {
    rank: 2,
    address: "0x32BC...A821",
    xp: 21850,
    level: 16,
    isCurrentUser: false,
  },
  {
    rank: 3,
    address: "0x71DA...102F",
    xp: 19600,
    level: 15,
    isCurrentUser: false,
  },
  {
    rank: 4,
    address: "0x92EF...BB14",
    xp: 15320,
    level: 12,
    isCurrentUser: false,
  },
  {
    rank: 5,
    address: "0x4F21...C901",
    xp: 12800,
    level: 10,
    isCurrentUser: false,
  },
  {
    rank: 6,
    address: "0xBC81...5737",
    xp: 2450,
    level: 5,
    isCurrentUser: true,
  },
];

function RankBadge({ rank }: { rank: number }) {
  const styles = {
    1: {
      wrapper: "border-yellow-500/20 bg-yellow-500/10",
      icon: "text-yellow-500",
    },
    2: {
      wrapper: "border-slate-400/20 bg-slate-400/10",
      icon: "text-slate-400",
    },
    3: {
      wrapper: "border-orange-500/20 bg-orange-500/10",
      icon: "text-orange-500",
    },
  };

  if (rank <= 3) {
    const style = styles[rank as keyof typeof styles];
    const Icon = rank === 1 ? Crown : Medal;

    return (
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.wrapper}`}
      >
        <Icon className={`h-5 w-5 ${style.icon}`} />
      </div>
    );
  }

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/40">
      <span className="text-sm font-bold text-muted-foreground">
        {rank}
      </span>
    </div>
  );
}

export function RewardsLeaderboard() {
  const currentUser = leaderboard.find(
    (user) => user.isCurrentUser
  );

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-border bg-card">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500/10">
              <Trophy className="h-5 w-5 text-yellow-500" />
            </div>

            <h2 className="text-lg font-bold tracking-tight">
              Leaderboard
            </h2>
          </div>

          <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
            Top community members ranked by experience points.
          </p>
        </div>

        {/* Global Badge */}
        <div className="flex w-fit items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2">
          <TrendingUp className="h-4 w-4 text-primary" />

          <span className="text-xs font-semibold text-primary">
            Global Ranking
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 border-b border-border p-4 sm:p-5">
        <div className="rounded-xl border border-border bg-muted/20 p-3 sm:p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />

            <span className="text-xs font-medium">
              Participants
            </span>
          </div>

          <p className="mt-2 text-xl font-bold">
            1,284
          </p>
        </div>

        <div className="rounded-xl border border-border bg-muted/20 p-3 sm:p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />

            <span className="text-xs font-medium">
              Your Position
            </span>
          </div>

          <p className="mt-2 text-xl font-bold text-primary">
            #{currentUser?.rank ?? "-"}
          </p>
        </div>
      </div>

      {/* Table Header - Desktop */}
      <div className="hidden grid-cols-[60px_minmax(0,1fr)_100px_100px] items-center gap-3 border-b border-border bg-muted/20 px-5 py-3 sm:grid">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Rank
        </span>

        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Wallet
        </span>

        <span className="text-right text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Level
        </span>

        <span className="text-right text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Total XP
        </span>
      </div>

      {/* Leaderboard List */}
      <div className="divide-y divide-border">
        {leaderboard.map((user) => (
          <div
            key={user.rank}
            className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 transition-colors sm:grid-cols-[60px_minmax(0,1fr)_100px_100px] sm:px-5 ${
              user.isCurrentUser
                ? "bg-primary/[0.06] hover:bg-primary/10"
                : "hover:bg-muted/30"
            }`}
          >
            {/* Rank */}
            <RankBadge rank={user.rank} />

            {/* Wallet */}
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/10 bg-primary/5">
                <Wallet className="h-4 w-4 text-primary" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="truncate text-sm font-semibold">
                    {user.address}
                  </span>

                  {user.isCurrentUser && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold text-primary">
                      YOU
                    </span>
                  )}
                </div>

                {/* Mobile Level */}
                <div className="mt-1 flex items-center gap-1.5 sm:hidden">
                  <Zap className="h-3 w-3 text-yellow-500" />

                  <span className="text-[11px] text-muted-foreground">
                    Level {user.level}
                  </span>
                </div>
              </div>
            </div>

            {/* Level - Desktop */}
            <div className="hidden text-right sm:block">
              <span className="inline-flex rounded-lg border border-border bg-muted/30 px-2.5 py-1 text-xs font-semibold">
                Lv. {user.level}
              </span>
            </div>

            {/* XP */}
            <div className="shrink-0 text-right">
              <div className="flex items-center justify-end gap-1">
                <Zap className="hidden h-3.5 w-3.5 text-yellow-500 sm:block" />

                <p className="text-sm font-bold">
                  {user.xp.toLocaleString()}
                </p>
              </div>

              <p className="text-[10px] text-muted-foreground">
                XP
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Current User Summary */}
      <div className="border-t border-border bg-muted/20 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Trophy className="h-4 w-4 text-primary" />
              </div>

              <p className="text-sm font-semibold">
                Your Ranking
              </p>
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              Keep earning XP to climb the leaderboard.
            </p>
          </div>

          <div className="flex items-center justify-between gap-5 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 sm:min-w-[180px]">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Your Rank
              </p>

              <p className="mt-1 text-xl font-bold text-primary">
                #{currentUser?.rank ?? "-"}
              </p>
            </div>

            <div className="text-right">
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Total XP
              </p>

              <p className="mt-1 text-lg font-bold">
                {currentUser?.xp.toLocaleString() ?? "0"}
              </p>
            </div>

            <ArrowUpRight className="h-4 w-4 text-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}