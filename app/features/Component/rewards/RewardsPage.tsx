"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { RewardsHeader } from "./RewardsHeader";
import { RewardsOverview } from "./RewardsOverview";
import { RewardsLevel } from "./RewardsLevel";
import { RewardsHistory } from "./QuestHistory";
import { RewardsLeaderboard } from "./RewardsLeaderboard";
import { RewardsBadge } from "./RewardsBadge";
import { RewardsCheckIn } from "./RewardsCheckIn";

interface RewardsSummary {
  totalXP: number;
  level: number;
  achievementsUnlocked: number;
  rank: number | null;
  participants: number;
}

interface RewardsData {
  success: boolean;
  authenticated: boolean;
  wallet: string;
  summary: RewardsSummary;
  history: Parameters<typeof RewardsHistory>[0]["history"];
  achievements: Parameters<typeof RewardsBadge>[0]["achievements"];
  leaderboard: unknown[];
}

const emptySummary: RewardsSummary = {
  totalXP: 0,
  level: 1,
  achievementsUnlocked: 0,
  rank: null,
  participants: 0,
};

type RewardsAuthEvent = {
  authenticated: boolean;
  address: string | null;
};

export default function RewardsPage() {
  const [summary, setSummary] = useState<RewardsSummary>(emptySummary);

  const [history, setHistory] = useState<
    Parameters<typeof RewardsHistory>[0]["history"]
  >([]);

  const [achievements, setAchievements] = useState<
    Parameters<typeof RewardsBadge>[0]["achievements"]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [wallet, setWallet] = useState<string | null>(null);

  const requestIdRef = useRef(0);

  const resetRewards = useCallback(() => {
    setSummary(emptySummary);
    setHistory([]);
    setAchievements([]);
    setError("");
  }, []);

  const loadRewards = useCallback(async () => {
    const currentRequest = ++requestIdRef.current;

    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/rewards/data", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (currentRequest !== requestIdRef.current) return;

      if (!response.ok || !result.success) {
        if (result.authenticated === false) {
          setAuthenticated(false);
          setWallet(null);
          resetRewards();
          return;
        }

        throw new Error(
          result.message || "Failed to load rewards data."
        );
      }

      const data = result as RewardsData;

      if (!data.authenticated) {
        setAuthenticated(false);
        setWallet(null);
        resetRewards();
        return;
      }

      setAuthenticated(true);
      setWallet(data.wallet);

      setSummary(data.summary ?? emptySummary);
      setHistory(data.history ?? []);
      setAchievements(data.achievements ?? []);
    } catch (err) {
      if (currentRequest !== requestIdRef.current) return;

      console.error("REWARDS PAGE ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load rewards data."
      );
    } finally {
      if (currentRequest === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [resetRewards]);

  useEffect(() => {
    void loadRewards();
  }, [loadRewards]);

  useEffect(() => {
    function handleRewardsAuth(event: Event) {
      const customEvent = event as CustomEvent<RewardsAuthEvent>;
      const authData = customEvent.detail;

      if (!authData) return;

      if (authData.authenticated && authData.address) {
        setAuthenticated(true);
        setWallet(authData.address);

        void loadRewards();
        return;
      }

      requestIdRef.current += 1;

      setAuthenticated(false);
      setWallet(null);
      resetRewards();
      setLoading(false);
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
  }, [loadRewards, resetRewards]);

  return (
    <main
      className="
        min-h-screen
        w-full
        space-y-6
        bg-slate-50
        text-slate-900
        transition-colors
        duration-300
        dark:bg-[#0b0e14]
        dark:text-slate-100
      "
    >
      {/* Navbar & Rewards Header */}
      <RewardsHeader />

      {/* Rewards Content */}
      <div className="space-y-6 px-3 pb-8 sm:px-5 lg:px-6">
        {/* Authentication Notice */}
        {!loading && !authenticated && !error && (
          <div
            className="
              rounded-xl
              border
              border-blue-500/20
              bg-blue-50
              p-4
              dark:bg-[#131823]
            "
          >
            <p className="text-sm font-medium text-blue-900 dark:text-slate-200">
              Connect your wallet to access Rewards.
            </p>

            <p className="mt-1 text-sm text-blue-700 dark:text-slate-400">
              Connect your wallet from the Navbar. Wallet verification
              will happen automatically.
            </p>
          </div>
        )}

        {/* Wallet Address */}
        {authenticated && wallet && (
          <div
            className="
              rounded-xl
              border
              border-slate-200
              bg-white
              px-4
              py-3
              dark:border-slate-800/60
              dark:bg-[#131823]
            "
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Quest wallet
              </span>

              <span className="font-mono text-xs text-slate-800 dark:text-slate-200 sm:text-sm">
                {wallet.slice(0, 6)}...{wallet.slice(-4)}
              </span>
            </div>
          </div>
        )}

      {/* Daily Check-in */}
      <RewardsCheckIn
        authenticated={authenticated}
        wallet={wallet}
        onClaimed={() => void loadRewards()}
      />
        {/* Loading */}
        {loading && (
          <div
            className="
              rounded-xl
              border
              border-slate-200
              bg-white
              p-4
              text-sm
              text-slate-500
              dark:border-slate-800/60
              dark:bg-[#131823]
              dark:text-slate-400
            "
          >
            Loading your quest data...
          </div>
        )}

        {/* API Error */}
        {!loading && error && (
          <div
            className="
              flex
              flex-wrap
              items-center
              justify-between
              gap-3
              rounded-xl
              border
              border-red-500/20
              bg-red-50
              p-4
              dark:bg-red-500/5
            "
          >
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => void loadRewards()}
              className="
                rounded-lg
                border
                border-slate-200
                bg-white
                px-3
                py-1.5
                text-xs
                font-semibold
                text-slate-700
                transition-colors
                hover:bg-slate-100
                dark:border-slate-800/60
                dark:bg-[#131823]
                dark:text-slate-300
                dark:hover:bg-[#1a2130]
              "
            >
              Try Again
            </button>
          </div>
        )}

        {/* XP Overview */}
        <RewardsOverview summary={summary} />

        {/* Level Progress */}
        <RewardsLevel summary={summary} />

        {/* Badges */}
        <RewardsBadge achievements={achievements} />

        {/* History & Leaderboard */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <RewardsHistory history={history} />

          <RewardsLeaderboard />
        </div>
      </div>
    </main>
  );
}
