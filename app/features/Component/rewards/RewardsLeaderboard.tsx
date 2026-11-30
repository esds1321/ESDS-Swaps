
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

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
  AlertCircle,
  UserRound,
} from "lucide-react";

interface LeaderboardUser {
  rank: number;
  address: string;
  xp: number;
  level: number;
}

interface LeaderboardData {
  success?: boolean;
  authenticated?: boolean;
  wallet?: string | null;

  summary?: {
    rank?: number | null;
    participants?: number;
    totalXP?: number;
    level?: number;
  };

  leaderboard?: LeaderboardUser[];
  message?: string;
}

interface RewardsLeaderboardProps {
  authenticated: boolean;
  wallet: string | null;
}

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("en-US").format(
    Number.isFinite(value) ? value : 0
  );
};

const normalizeAddress = (
  address?: string | null
) => {
  return address?.trim().toLowerCase() ?? "";
};

const shortenAddress = (address: string) => {
  if (!address) return "Unknown wallet";

  if (address.length < 12) return address;

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/* =========================================================
   RANK BADGE
========================================================= */

function RankBadge({ rank }: { rank: number }) {
  const styles: Record<
    number,
    {
      wrapper: string;
      icon: string;
    }
  > = {
    1: {
      wrapper: "border-yellow-500/30 bg-yellow-500/10",
      icon: "text-yellow-500",
    },
    2: {
      wrapper: "border-slate-400/30 bg-slate-400/10",
      icon: "text-slate-400",
    },
    3: {
      wrapper: "border-orange-500/30 bg-orange-500/10",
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

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon: Icon,
  label,
  value,
  color = "blue",
}: {
  icon: typeof Users;
  label: string;
  value: string;
  color?: "blue" | "yellow";
}) {
  const colorStyles = {
    blue: "bg-blue-500/10 text-blue-500",
    yellow: "bg-yellow-500/10 text-yellow-500",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800/60 dark:bg-[#0b0e14] sm:p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${colorStyles[color]}`}
        >
          <Icon className="h-4 w-4" />
        </div>

        <span className="text-xs font-medium">
          {label}
        </span>
      </div>

      <p className="mt-3 text-xl font-bold sm:text-2xl">
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   LEADERBOARD
========================================================= */

export function RewardsLeaderboard({
  authenticated,
  wallet,
}: RewardsLeaderboardProps) {
  const [leaderboard, setLeaderboard] =
    useState<LeaderboardUser[]>([]);

  const [participants, setParticipants] =
    useState(0);

  const [currentRank, setCurrentRank] =
    useState<number | null>(null);

  const [currentXP, setCurrentXP] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  /*
   * Wallet identity comes exclusively from RewardsPage.
   */
  const activeWallet =
    authenticated
      ? normalizeAddress(wallet)
      : "";

  /*
   * Prevent outdated requests from overwriting
   * the latest leaderboard state.
   */
  const requestIdRef = useRef(0);

  /* =========================================================
     CLEAR PRIVATE DATA ON WALLET CHANGE
  ========================================================= */

  useEffect(() => {
    setCurrentRank(null);
    setCurrentXP(0);

    setLeaderboard((previous) =>
      previous.map((user) => ({
        ...user,
      }))
    );

  }, [activeWallet]);

  /* =========================================================
     LOAD LEADERBOARD
  ========================================================= */

  const loadLeaderboard = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    const walletAtRequest = activeWallet;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "/api/rewards/data",
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const contentType =
        response.headers.get("content-type") ?? "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          response.status === 404
            ? "Rewards API route was not found."
            : `Unexpected server response (${response.status}).`
        );
      }

      const result: LeaderboardData =
        await response.json();

      /*
       * Ignore outdated requests.
       */
      if (
        requestId !== requestIdRef.current ||
        walletAtRequest !== activeWallet
      ) {
        return;
      }

      /*
       * Normalize public leaderboard.
       *
       * API is used only for public ranking data.
       * API isCurrentUser is never trusted.
       */
      const rawLeaderboard =
        Array.isArray(result.leaderboard)
          ? result.leaderboard
          : [];

      const normalizedLeaderboard: LeaderboardUser[] =
        rawLeaderboard.map((user, index) => ({
          rank: Number(user.rank ?? index + 1),
          address: user.address ?? "",
          xp: Number(user.xp ?? 0),
          level: Number(user.level ?? 1),
        }));

      /*
       * Update public leaderboard.
       */
      setLeaderboard(normalizedLeaderboard);

      setParticipants(
        Number(
          result.summary?.participants ??
            normalizedLeaderboard.length
        )
      );

      /*
       * Match the active wallet directly.
       *
       * This is the ONLY identity comparison
       * used by the leaderboard.
       */
      const currentUser =
        walletAtRequest !== ""
          ? normalizedLeaderboard.find(
              (user) =>
                normalizeAddress(user.address) ===
                walletAtRequest
            )
          : undefined;

      /*
       * API private summary is accepted only when
       * its authenticated wallet matches the active wallet.
       *
       * This does not determine the YOU badge.
       */
      const apiWallet = normalizeAddress(
        result.wallet
      );

      const apiSessionMatchesWallet =
        walletAtRequest !== "" &&
        result.success === true &&
        result.authenticated === true &&
        apiWallet === walletAtRequest;

      if (walletAtRequest !== "") {
        setCurrentRank(
          apiSessionMatchesWallet &&
          result.summary?.rank != null
            ? Number(result.summary.rank)
            : currentUser?.rank ?? null
        );

        setCurrentXP(
          Number(
            currentUser?.xp ??
              (
                apiSessionMatchesWallet
                  ? result.summary?.totalXP
                  : 0
              ) ??
              0
          )
        );
      } else {
        /*
         * Logged-out users have no private statistics.
         */
        setCurrentRank(null);
        setCurrentXP(0);
      }

      setError("");
    } catch (err) {
      if (
        requestId !== requestIdRef.current ||
        walletAtRequest !== activeWallet
      ) {
        return;
      }

      console.error(
        "LEADERBOARD ERROR:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load leaderboard."
      );
    } finally {
      if (
        requestId === requestIdRef.current &&
        walletAtRequest === activeWallet
      ) {
        setLoading(false);
      }
    }
  }, [activeWallet]);

  /* =========================================================
     INITIAL LOAD / WALLET CHANGE
  ========================================================= */

  useEffect(() => {
    void loadLeaderboard();

    return () => {
      requestIdRef.current++;
    };
  }, [loadLeaderboard]);

  /* =========================================================
     CURRENT USER
  ========================================================= */

  const currentUser =
    authenticated && activeWallet !== ""
      ? leaderboard.find(
          (user) =>
            normalizeAddress(user.address) ===
            activeWallet
        )
      : undefined;

  const displayedRank = authenticated
    ? currentRank ?? currentUser?.rank ?? null
    : null;

  const topThree = leaderboard
    .filter(
      (user) =>
        user.rank >= 1 &&
        user.rank <= 3
    )
    .sort((a, b) => a.rank - b.rank);

  /* =========================================================
     UI
  ========================================================= */

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-foreground shadow-sm dark:border-slate-800/60 dark:bg-[#0b0e14]">

      {/* HEADER */}
      <div className="flex flex-col gap-4 border-b border-slate-200 p-4 dark:border-slate-800/60 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-500/10">
              <Trophy className="h-5 w-5 text-yellow-500" />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Leaderboard
              </h2>

              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                ESDS Rewards Ranking
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Top community members ranked by experience points.
            Complete quests and climb the global rankings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex w-fit items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2">
            <TrendingUp className="h-4 w-4 text-blue-500" />

            <span className="text-xs font-semibold text-blue-500">
              Global Ranking
            </span>
          </div>

          <button
            type="button"
            onClick={() => void loadLeaderboard()}
            disabled={loading}
            aria-label="Refresh leaderboard"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-muted-foreground transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                loading ? "animate-spin" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-2 gap-3 border-b border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823] sm:p-5">
        <StatCard
          icon={Users}
          label="Participants"
          value={
            loading
              ? "..."
              : formatNumber(participants)
          }
          color="blue"
        />

        <StatCard
          icon={Trophy}
          label={
            authenticated
              ? "Your Position"
              : "Top Rank"
          }
          value={
            loading
              ? "..."
              : authenticated && displayedRank
                ? `#${formatNumber(displayedRank)}`
                : leaderboard.length > 0
                  ? `#${formatNumber(leaderboard[0].rank)}`
                  : "-"
          }
          color="yellow"
        />
      </div>

      {/* LOADING */}
      {loading && leaderboard.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-3 p-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10">
            <RefreshCw className="h-5 w-5 animate-spin text-blue-500" />
          </div>

          <p className="text-sm font-medium text-muted-foreground">
            Loading leaderboard...
          </p>
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center gap-3 p-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
            <AlertCircle className="h-6 w-6 text-red-500" />
          </div>

          <div>
            <p className="text-sm font-semibold">
              Unable to load leaderboard
            </p>

            <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
              {error}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadLeaderboard()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-[#131823] dark:hover:bg-[#1a2130]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try Again
          </button>
        </div>
      )}

      {/* EMPTY PUBLIC LEADERBOARD */}
      {!loading &&
        !error &&
        leaderboard.length === 0 && (
          <div className="flex flex-col items-center justify-center p-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
              <UserRound className="h-7 w-7 text-blue-500" />
            </div>

            <p className="mt-4 text-sm font-bold">
              No leaderboard data yet
            </p>

            <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
              Start earning XP to appear on the global leaderboard.
            </p>
          </div>
        )}

      {/* TOP THREE */}
      {!loading &&
        !error &&
        topThree.length > 0 && (
          <div className="border-b border-slate-200 bg-gradient-to-b from-yellow-500/[0.04] to-transparent p-4 dark:border-slate-800/60 sm:p-5">
            <div className="mb-4 flex items-center gap-2">
              <Crown className="h-4 w-4 text-yellow-500" />

              <h3 className="text-xs font-bold uppercase tracking-wider">
                Top Performers
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {topThree.map((user) => {
                const isFirst = user.rank === 1;

                /*
                 * YOU is determined only by active props.
                 */
                const showYou =
                  authenticated &&
                  activeWallet !== "" &&
                  normalizeAddress(user.address) ===
                    activeWallet;

                return (
                  <div
                    key={`${user.address}-${user.rank}`}
                    className={`relative overflow-hidden rounded-xl border p-4 ${
                      isFirst
                        ? "border-yellow-500/30 bg-yellow-500/[0.07]"
                        : "border-slate-200 bg-white dark:border-slate-800/60 dark:bg-[#131823]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {user.rank === 1 ? (
                          <Crown className="h-5 w-5 text-yellow-500" />
                        ) : (
                          <Medal
                            className={`h-5 w-5 ${
                              user.rank === 2
                                ? "text-slate-400"
                                : "text-orange-500"
                            }`}
                          />
                        )}

                        <span className="text-xs font-bold text-muted-foreground">
                          RANK #{user.rank}
                        </span>
                      </div>

                      {showYou && (
                        <span className="rounded-full bg-blue-500/10 px-2 py-1 text-[9px] font-bold text-blue-500">
                          YOU
                        </span>
                      )}
                    </div>

                    <p className="mt-4 truncate text-sm font-bold">
                      {shortenAddress(user.address)}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[11px] text-muted-foreground">
                        Level {user.level}
                      </span>

                      <span className="flex items-center gap-1 text-sm font-bold">
                        <Zap className="h-3.5 w-3.5 text-yellow-500" />
                        {formatNumber(user.xp)}

                        <span className="text-[10px] font-medium text-muted-foreground">
                          XP
                        </span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      {/* TABLE HEADER */}
      {!loading &&
        !error &&
        leaderboard.length > 0 && (
          <>
            <div className="hidden grid-cols-[60px_minmax(0,1fr)_100px_100px] items-center gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800/60 dark:bg-[#131823] sm:grid">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Rank
              </span>

              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Wallet
              </span>

              <span className="text-right text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Level
              </span>

              <span className="text-right text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Total XP
              </span>
            </div>

            {/* TABLE */}
            <div className="divide-y divide-slate-200 dark:divide-slate-800/60">
              {leaderboard.map((user) => {
                const showYou =
                  authenticated &&
                  activeWallet !== "" &&
                  normalizeAddress(user.address) ===
                    activeWallet;

                return (
                  <div
                    key={`${user.address}-${user.rank}`}
                    className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 transition-colors sm:grid-cols-[60px_minmax(0,1fr)_100px_100px] sm:px-5 ${
                      showYou
                        ? "bg-blue-500/[0.07] hover:bg-blue-500/[0.11]"
                        : "hover:bg-slate-50 dark:hover:bg-[#131823]"
                    }`}
                  >
                    <RankBadge rank={user.rank} />

                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-500/10 bg-blue-500/5">
                        <Wallet className="h-4 w-4 text-blue-500" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="truncate text-sm font-semibold">
                            {shortenAddress(user.address)}
                          </span>

                          {showYou && (
                            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[9px] font-bold text-blue-500">
                              YOU
                            </span>
                          )}
                        </div>

                        <div className="mt-1 flex items-center gap-1.5 sm:hidden">
                          <Zap className="h-3 w-3 text-yellow-500" />

                          <span className="text-[11px] text-muted-foreground">
                            Level {user.level}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="hidden text-right sm:block">
                      <span className="inline-flex rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold dark:border-slate-800/60 dark:bg-[#131823]">
                        Lv. {user.level}
                      </span>
                    </div>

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
                );
              })}
            </div>
          </>
        )}

      {/* FOOTER / PERSONAL SUMMARY */}
      <div className="border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823] sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/10 bg-blue-500/10">
                <Trophy className="h-4 w-4 text-blue-500" />
              </div>

              <p className="text-sm font-bold">
                {authenticated
                  ? "Your Ranking"
                  : "Global Leaderboard"}
              </p>
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              {authenticated
                ? "Keep earning XP to climb the leaderboard."
                : "Public rankings are visible to everyone."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-[260px]">
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/[0.07] p-3">
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                {authenticated
                  ? "Your Rank"
                  : "Rank #1"}
              </p>

              <p className="mt-1 text-xl font-bold text-blue-500">
                {loading
                  ? "..."
                  : authenticated && displayedRank
                    ? `#${formatNumber(displayedRank)}`
                    : leaderboard.length > 0
                      ? `#${formatNumber(leaderboard[0].rank)}`
                      : "-"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800/60 dark:bg-[#0b0e14]">
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                {authenticated
                  ? "Your Total XP"
                  : "Top XP"}
              </p>

              <p className="mt-1 text-xl font-bold">
                {loading
                  ? "..."
                  : authenticated
                    ? formatNumber(currentXP)
                    : leaderboard.length > 0
                      ? formatNumber(leaderboard[0].xp)
                      : "0"}
              </p>
            </div>
          </div>
        </div>

        {authenticated && currentUser && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-blue-500/10 bg-blue-500/[0.04] px-3 py-2">
            <Sparkles className="h-4 w-4 shrink-0 text-blue-500" />

            <p className="text-xs text-muted-foreground">
              You are currently ranked{" "}
              <span className="font-bold text-blue-500">
                #{formatNumber(currentUser.rank)}
              </span>{" "}
              among the listed participants.
            </p>

            <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-blue-500" />
          </div>
        )}

        {!authenticated && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800/60 dark:bg-[#0b0e14]">
            <Users className="h-4 w-4 shrink-0 text-blue-500" />

            <p className="text-xs text-muted-foreground">
              This leaderboard is public. Connect your wallet to
              highlight your own rank.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
