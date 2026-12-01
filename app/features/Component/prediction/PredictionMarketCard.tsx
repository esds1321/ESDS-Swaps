"use client";

import { Orbitron } from "next/font/google";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Clock3,
  TrendingUp,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export type PredictionMarket = {
  id: string;
  ticker: string;
  company: string;
  question: string;
  category: string;
  yesProbability: number;
  noProbability: number;
  volume: string;
  deadline: string;
  status: "Active" | "Upcoming" | "Resolved";
  change24h?: number;
};

type PredictionMarketCardProps = {
  market: PredictionMarket;
};

function clampProbability(value: number) {
  if (!Number.isFinite(value)) return 50;
  return Math.min(100, Math.max(0, value));
}

export default function PredictionMarketCard({
  market,
}: PredictionMarketCardProps) {
  const isActive = market.status === "Active";

  // YES is the canonical probability.
  // NO is calculated to guarantee that both add up to 100%.
  const yesProbability = clampProbability(market.yesProbability);
  const noProbability = 100 - yesProbability;

  const change = Number.isFinite(market.change24h)
    ? market.change24h ?? 0
    : 0;

  const statusStyles = {
    Active:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-500",
    Upcoming:
      "border-blue-500/20 bg-blue-500/10 text-blue-500",
    Resolved:
      "border-slate-300 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400",
  };

  return (
    <article className={`${orbitron.className} group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 dark:border-slate-800 dark:bg-[#0c1220]`}>
      {/* Market information */}
      <div className="p-5">
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm font-black text-blue-600 dark:border-slate-700 dark:bg-[#151e30] dark:text-blue-400">
              {market.ticker.slice(0, 4)}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold">{market.ticker}</h3>

                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {market.category}
                </span>
              </div>

              <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                {market.company}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-lg border px-2.5 py-1 text-[10px] font-bold ${statusStyles[market.status]}`}
          >
            {market.status}
          </span>
        </div>

        {/* Market question */}
        <Link
          href={`/prediction/markets/${market.id}`}
          className="block"
        >
          <h4 className="min-h-[52px] text-base font-bold leading-6 transition group-hover:text-blue-500">
            {market.question}
          </h4>
        </Link>

        {/* Probabilities */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <ProbabilityBox
            label="YES"
            probability={yesProbability}
            positive
          />

          <ProbabilityBox
            label="NO"
            probability={noProbability}
            positive={false}
          />
        </div>

        {/* Probability bar */}
        <div
          className="mt-4 flex h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          role="img"
          aria-label={`YES ${yesProbability}%, NO ${noProbability}%`}
        >
          <div
            className="bg-emerald-500 transition-all duration-500"
            style={{ width: `${yesProbability}%` }}
          />

          <div
            className="bg-red-500 transition-all duration-500"
            style={{ width: `${noProbability}%` }}
          />
        </div>

        {/* Market metadata */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <BarChart3
              size={15}
              className="shrink-0 text-slate-400"
            />

            <div>
              <p className="text-[10px] text-slate-400">
                Volume
              </p>

              <p className="text-xs font-bold">
                {market.volume}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Clock3
              size={15}
              className="shrink-0 text-slate-400"
            />

            <div>
              <p className="text-[10px] text-slate-400">
                Deadline
              </p>

              <p className="text-xs font-bold">
                {market.deadline}
              </p>
            </div>
          </div>
        </div>

        {/* Probability change */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="text-xs text-slate-400">
            24h probability change
          </span>

          <span
            className={`flex items-center gap-1 text-xs font-bold ${
              change >= 0
                ? "text-emerald-500"
                : "text-red-500"
            }`}
          >
            {change >= 0 ? (
              <TrendingUp size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}

            {change >= 0 ? "+" : ""}
            {change.toFixed(1)} pp
          </span>
        </div>
      </div>

      {/* Trading actions */}
      <div className="grid grid-cols-2 gap-3 border-t border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#080d18]/70">
        <TradeLink
          marketId={market.id}
          outcome="YES"
          active={isActive}
        />

        <TradeLink
          marketId={market.id}
          outcome="NO"
          active={isActive}
        />
      </div>

      {/* Demo label */}
      <div className="absolute right-4 top-4 -z-0 opacity-0">
        <span>DEMO</span>
      </div>
    </article>
  );
}

function ProbabilityBox({
  label,
  probability,
  positive,
}: {
  label: "YES" | "NO";
  probability: number;
  positive: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-3 ${
        positive
          ? "border-emerald-500/20 bg-emerald-500/5"
          : "border-red-500/20 bg-red-500/5"
      }`}
    >
      <p
        className={`text-xs font-bold ${
          positive ? "text-emerald-500" : "text-red-500"
        }`}
      >
        {label}
      </p>

      <p className="mt-1 text-2xl font-black tracking-tight">
        {probability.toFixed(1)}%
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        Estimated probability
      </p>
    </div>
  );
}

function TradeLink({
  marketId,
  outcome,
  active,
}: {
  marketId: string;
  outcome: "YES" | "NO";
  active: boolean;
}) {
  const isYes = outcome === "YES";

  const baseClass =
    "flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition";

  const activeClass = isYes
    ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white dark:text-emerald-400"
    : "bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white dark:text-red-400";

  const disabledClass =
    "cursor-not-allowed bg-slate-200 text-slate-400 dark:bg-slate-800";

  if (!active) {
    return (
      <button
        type="button"
        disabled
        className={`${baseClass} ${disabledClass}`}
        aria-label={`${outcome} trading unavailable`}
      >
        {outcome}
        {isYes ? (
          <ArrowUpRight size={16} />
        ) : (
          <ArrowDownRight size={16} />
        )}
      </button>
    );
  }

  return (
    <Link
      href={`/prediction/markets/${marketId}?outcome=${outcome}`}
      className={`${baseClass} ${activeClass}`}
      aria-label={`View ${outcome} prediction for market ${marketId}`}
    >
      {outcome}
      {isYes ? (
        <ArrowUpRight size={16} />
      ) : (
        <ArrowDownRight size={16} />
      )}
    </Link>
  );
}