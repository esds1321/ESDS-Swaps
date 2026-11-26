"use client";

import { useCallback, useEffect, useState } from "react";

import { RewardsHeader } from "./RewardsHeader";
import { RewardsOverview } from "./RewardsOverview";
import { RewardsLevel } from "./RewardsLevel";
import { RewardsHistory } from "./RewardsHistory";
import { RewardsLeaderboard } from "./RewardsLeaderboard";
import { RewardsBadge } from "./RewardsBadge";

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

export default function RewardsPage() {
  const [summary, setSummary] = useState<RewardsSummary>(emptySummary);
  const [history, setHistory] = useState<Parameters<typeof RewardsHistory>[0]["history"]>([]);
  const [achievements, setAchievements] = useState<Parameters<typeof RewardsBadge>[0]["achievements"]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRewards = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/rewards/data", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load rewards data."
        );
      }

      const data = result as RewardsData;

      setSummary(data.summary);
      setHistory(data.history);
      setAchievements(data.achievements);
    } catch (err) {
      console.error("REWARDS PAGE ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load rewards data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRewards();
  }, [loadRewards]);

  return (
    <main className="w-full space-y-6">
      {/* Header */}
      <RewardsHeader />

      {/* Loading */}
      {loading && (
        <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          Loading your rewards data...
        </div>
      )}

      {/* API Error */}
      {!loading && error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <p className="text-sm text-red-500">{error}</p>

          <button
            type="button"
            onClick={loadRewards}
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-muted"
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
    </main>
  );
}