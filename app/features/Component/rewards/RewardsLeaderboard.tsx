"use client";

import { useCallback, useEffect, useState } from "react";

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
  RefreshCw,
} from "lucide-react";

interface LeaderboardUser {
  rank: number;
  address: string;
  xp: number;
  level: number;
  isCurrentUser?: boolean;
}

interface LeaderboardData {
  success?: boolean;
  authenticated?: boolean;
  wallet?: string;
  summary?: {
    rank?: number | null;
    participants?: number;
    totalXP?: number;
    level?: number;
  };
  leaderboard?: LeaderboardUser[];
  message?: string;
}

interface RewardsAuthEvent {
  authenticated: boolean;
  address: string | null;
}

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("en-US").format(value);
};

const shortenAddress = (address: string) => {
  if (!address || address.length < 12) return address;

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

function RankBadge({ rank }: { rank: number }) {
  const styles: Record<
    number,
    {
      wrapper: string;
      icon: string;
    }
  > = {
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

  if (rank >= 1 && rank <= 3) {
    const style = styles[rank];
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
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800/60 dark:bg-[#131823]">
      <span className="text-sm font-bold text-muted-foreground">
        {rank}
      </span>
    </div>
  );
}

export function RewardsLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [currentWallet, setCurrentWallet] = useState<string | null>(null);

  const [participants, setParticipants] = useState(0);
  const [currentRank, setCurrentRank] = useState<number | null>(null);
  const [currentXP, setCurrentXP] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLeaderboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/rewards/data", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result: LeaderboardData = await response.json();

      if (!response.ok || !result.success) {
        if (result.authenticated === false) {
          setLeaderboard([]);
          setCurrentWallet(null);
          setParticipants(0);
          setCurrentRank(null);
          setCurrentXP(0);

          return;
        }

        throw new Error(
          result.message || "Failed to load leaderboard."
        );
      }

      const wallet = result.wallet ?? null;

      const rawLeaderboard = Array.isArray(result.leaderboard)
        ? result.leaderboard
        : [];

      const normalizedLeaderboard = rawLeaderboard.map(
        (user, index) => {
          const address = user.address ?? "";

          return {
            ...user,
            rank: user.rank ?? index + 1,
            address,
            xp: Number(user.xp ?? 0),
            level: Number(user.level ?? 1),
            isCurrentUser:
              !!wallet &&
              address.toLowerCase() === wallet.toLowerCase(),
          };
        }
      );

      setLeaderboard(normalizedLeaderboard);
      setCurrentWallet(wallet);

      setParticipants(
        Number(
          result.summary?.participants ??
            normalizedLeaderboard.length
        )
      );

      setCurrentRank(result.summary?.rank ?? null);

      const userEntry = normalizedLeaderboard.find(
        (user) => user.isCurrentUser
      );

      setCurrentXP(
        Number(userEntry?.xp ?? result.summary?.totalXP ?? 0)
      );
    } catch (err) {
      console.error("LEADERBOARD ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load leaderboard."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    void loadLeaderboard();
  }, [loadLeaderboard]);

  // Refresh after Navbar authentication
  useEffect(() => {
    function handleRewardsAuth(event: Event) {
      const customEvent = event as CustomEvent<RewardsAuthEvent>;
      const authData = customEvent.detail;

      if (!authData) return;

      if (authData.authenticated) {
        setCurrentWallet(authData.address);
        void loadLeaderboard();
      } else {
        setLeaderboard([]);
        setCurrentWallet(null);
        setParticipants(0);
        setCurrentRank(null);
        setCurrentXP(0);
        setError("");
        setLoading(false);
      }
    }

    window.addEventListener(
      "esds:rewards-auth-changed",
      handleRewardsAuth
    );

    return () => {
      window.removeEventListener(
        "esds:rewards-auth-changed",
        handleRewardsAuth
      );
    };
  }, [loadLeaderboard]);

  const currentUser = leaderboard.find(
    (user) => user.isCurrentUser
  );

  const displayedRank = currentRank ?? currentUser?.rank ?? null;

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-foreground shadow-sm dark:border-slate-800/60 dark:bg-[#0b0e14]">

      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 p-4 dark:border-slate-800/60 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-yellow-500/10 bg-yellow-500/10">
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
        <div className="flex w-fit items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2">
          <TrendingUp className="h-4 w-4 text-blue-500" />

          <span className="text-xs font-semibold text-blue-500">
            Global Ranking
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 border-b border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823] sm:p-5">

        {/* Participants */}
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800/60 dark:bg-[#0b0e14] sm:p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />

            <span className="text-xs font-medium">
              Participants
            </span>
          </div>

          <p className="mt-2 text-xl font-bold sm:text-2xl">
            {loading ? "..." : formatNumber(participants)}
          </p>
        </div>

        {/* Your Position */}
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800/60 dark:bg-[#0b0e14] sm:p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="h-4 w-4 text-blue-500" />

            <span className="text-xs font-medium">
              Your Position
            </span>
          </div>

          <p className="mt-2 text-xl font-bold text-blue-500 sm:text-2xl">
            {loading
              ? "..."
              : displayedRank
                ? `#${formatNumber(displayedRank)}`
                : "-"}
          </p>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center gap-2 p-10 text-sm text-muted-foreground">
          <RefreshCw className="h-4 w-4 animate-spin text-blue-500" />
          Loading leaderboard...
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
          <p className="text-sm text-red-500">{error}</p>

          <button
            type="button"
            onClick={() => void loadLeaderboard()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* Empty */}
      {!loading && !error && leaderboard.length === 0 && (
        <div className="flex flex-col items-center justify-center p-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/10 bg-blue-500/10">
            <Trophy className="h-6 w-6 text-blue-500" />
          </div>

          <p className="mt-3 text-sm font-semibold">
            No leaderboard data yet
          </p>

          <p className="mt-1 max-w-sm text-xs text-muted-foreground">
            Connect your wallet and start earning XP to appear on the leaderboard.
          </p>
        </div>
      )}

      {/* Table Header */}
      {!loading && leaderboard.length > 0 && (
        <>
          <div className="hidden grid-cols-[60px_minmax(0,1fr)_100px_100px] items-center gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800/60 dark:bg-[#131823] sm:grid">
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
          <div className="divide-y divide-slate-200 dark:divide-slate-800/60">
            {leaderboard.map((user) => (
              <div
                key={`${user.address}-${user.rank}`}
                className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 transition-colors sm:grid-cols-[60px_minmax(0,1fr)_100px_100px] sm:px-5 ${
                  user.isCurrentUser
                    ? "bg-blue-500/[0.07] hover:bg-blue-500/[0.11]"
                    : "hover:bg-slate-50 dark:hover:bg-[#131823]"
                }`}
              >
                {/* Rank */}
                <RankBadge rank={user.rank} />

                {/* Wallet */}
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-500/10 bg-blue-500/5">
                    <Wallet className="h-4 w-4 text-blue-500" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="truncate text-sm font-semibold">
                        {shortenAddress(user.address)}
                      </span>

                      {user.isCurrentUser && (
                        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[9px] font-bold text-blue-500">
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

                {/* Level */}
                <div className="hidden text-right sm:block">
                  <span className="inline-flex rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-foreground dark:border-slate-800/60 dark:bg-[#131823]">
                    Lv. {user.level}
                  </span>
                </div>

                {/* XP */}
                <div className="shrink-0 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Zap className="hidden h-3.5 w-3.5 text-yellow-500 sm:block" />

                    <p className="text-sm font-bold sm:text-base">
                      {formatNumber(user.xp)}
                    </p>
                  </div>

                  <p className="text-[10px] text-muted-foreground">
                    XP
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Current User Summary */}
      <div className="border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/10 bg-blue-500/10">
                <Trophy className="h-4 w-4 text-blue-500" />
              </div>

              <p className="text-sm font-semibold">
                Your Ranking
              </p>
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              Keep earning XP to climb the leaderboard.
            </p>
          </div>

          <div className="flex items-center justify-between gap-5 rounded-xl border border-blue-500/20 bg-blue-500/[0.07] px-4 py-3 sm:min-w-[180px]">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Your Rank
              </p>

              <p className="mt-1 text-xl font-bold text-blue-500">
                {loading
                  ? "..."
                  : displayedRank
                    ? `#${formatNumber(displayedRank)}`
                    : "-"}
              </p>
            </div>

            <div className="text-right">
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Total XP
              </p>

              <p className="mt-1 text-lg font-bold">
                {loading ? "..." : formatNumber(currentXP)}
              </p>
            </div>

            <ArrowUpRight className="h-4 w-4 text-blue-500" />
          </div>
        </div>
      </div>
    </section>
  );
}