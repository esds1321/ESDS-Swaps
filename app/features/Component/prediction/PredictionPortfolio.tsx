"use client";

import { Orbitron } from "next/font/google";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  ExternalLink,
  TrendingUp,
  Wallet,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type PositionStatus = "Active" | "Won" | "Lost";

type PortfolioPosition = {
  id: string;
  ticker: string;
  company: string;
  question: string;
  outcome: "YES" | "NO";
  shares: number;
  averagePrice: number;
  currentPrice: number;
  invested: number;
  status: PositionStatus;
  deadline: string;
};

const demoPositions: PortfolioPosition[] = [
  {
    id: "aapl-demo",
    ticker: "AAPL",
    company: "Apple Inc.",
    question: "Will Apple stock rise by the end of 2026?",
    outcome: "YES",
    shares: 80.65,
    averagePrice: 0.62,
    currentPrice: 0.71,
    invested: 50,
    status: "Active",
    deadline: "30 Dec 2026",
  },
  {
    id: "nvda-demo",
    ticker: "NVDA",
    company: "NVIDIA",
    question: "Will NVIDIA outperform the market?",
    outcome: "YES",
    shares: 120.68,
    averagePrice: 0.29,
    currentPrice: 0.71,
    invested: 35,
    status: "Active",
    deadline: "30 Dec 2026",
  },
  {
    id: "tsla-demo",
    ticker: "TSLA",
    company: "Tesla Inc.",
    question: "Will Tesla close above its target price?",
    outcome: "NO",
    shares: 52.08,
    averagePrice: 0.48,
    currentPrice: 0.52,
    invested: 25,
    status: "Active",
    deadline: "30 Dec 2026",
  },
  {
    id: "msft-demo",
    ticker: "MSFT",
    company: "Microsoft",
    question: "Will Microsoft reach a new high?",
    outcome: "YES",
    shares: 71.43,
    averagePrice: 0.56,
    currentPrice: 1,
    invested: 40,
    status: "Won",
    deadline: "28 Nov 2026",
  },
  {
    id: "coin-demo",
    ticker: "COIN",
    company: "Coinbase",
    question: "Will Coinbase outperform this quarter?",
    outcome: "NO",
    shares: 73.17,
    averagePrice: 0.41,
    currentPrice: 0,
    invested: 30,
    status: "Lost",
    deadline: "20 Nov 2026",
  },
];

const formatUsd = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const formatPercent = (value: number) =>
  `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;

export default function PredictionPortfolio() {
  const [filter, setFilter] = useState<
    "All" | "Active" | "Won" | "Lost"
  >("All");

  const [search, setSearch] = useState("");

  const activePositions = demoPositions.filter(
    (position) => position.status === "Active"
  );

  const totalInvested = demoPositions.reduce(
    (total, position) => total + position.invested,
    0
  );

  const activeValue = activePositions.reduce(
    (total, position) =>
      total + position.shares * position.currentPrice,
    0
  );

  const realizedPayout = demoPositions
    .filter((position) => position.status === "Won")
    .reduce(
      (total, position) => total + position.shares,
      0
    );

  const totalProfit = activeValue + realizedPayout - totalInvested;

  const profitPercentage =
    totalInvested > 0
      ? (totalProfit / totalInvested) * 100
      : 0;

  const filteredPositions = useMemo(() => {
    return demoPositions.filter((position) => {
      const matchesFilter =
        filter === "All" || position.status === filter;

      const searchTerm = search.toLowerCase();

      const matchesSearch =
        position.ticker.toLowerCase().includes(searchTerm) ||
        position.company.toLowerCase().includes(searchTerm) ||
        position.question.toLowerCase().includes(searchTerm);

      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const statusStyles: Record<PositionStatus, string> = {
    Active:
      "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Won:
      "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    Lost:
      "bg-red-500/10 text-red-500 border-red-500/20",
  };

  return (
    <div className={`${orbitron.className} space-y-6`}>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <BriefcaseBusiness className="h-5 w-5 text-violet-500" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
              ESDS Prediction
            </span>
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-500">
              DEMO
            </span>
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">
            My Portfolio
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track your prediction positions and simulated performance.
          </p>
        </div>

        <Link
          href="/prediction"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-slate-100 dark:border-white/10 dark:hover:bg-white/5"
        >
          <ArrowLeft className="h-4 w-4" />
          Explore Markets
        </Link>
      </div>

      {/* Demo Notice */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
        <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
          Simulation portfolio
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
          The figures below are illustrative demo data. They do not
          represent real deposits, assets, withdrawable balances, or
          guaranteed payouts.
        </p>
      </div>

      {/* Main Balance */}
      <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/15 via-indigo-500/10 to-transparent p-5 sm:p-7">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Wallet className="h-4 w-4" />
          Simulated Portfolio Value
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {formatUsd(activeValue + realizedPayout)}
            </h2>

            <div className="mt-2 flex items-center gap-2 text-sm">
              {profitPercentage >= 0 ? (
                <ArrowUpRight className="h-4 w-4 text-emerald-500" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-500" />
              )}

              <span
                className={
                  profitPercentage >= 0
                    ? "font-semibold text-emerald-500"
                    : "font-semibold text-red-500"
                }
              >
                {formatPercent(profitPercentage)}
              </span>

              <span className="text-slate-500">
                simulated return
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Simulated P/L
            </p>
            <p
              className={`mt-1 text-xl font-bold ${
                totalProfit >= 0
                  ? "text-emerald-500"
                  : "text-red-500"
              }`}
            >
              {totalProfit >= 0 ? "+" : ""}
              {formatUsd(totalProfit)}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Invested"
          value={formatUsd(totalInvested)}
          icon={<Wallet className="h-5 w-5" />}
        />

        <StatCard
          label="Active Positions"
          value={String(activePositions.length)}
          icon={<TrendingUp className="h-5 w-5" />}
        />

        <StatCard
          label="Simulated Payout"
          value={formatUsd(realizedPayout)}
          icon={<ArrowUpRight className="h-5 w-5" />}
        />

        <StatCard
          label="Total Positions"
          value={String(demoPositions.length)}
          icon={<BriefcaseBusiness className="h-5 w-5" />}
        />
      </div>

      {/* Positions */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0b1020]">
        <div className="border-b border-slate-200 p-5 dark:border-white/10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold">
                My Positions
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Your prediction positions and their simulated values.
              </p>
            </div>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search ticker or company..."
              className="w-full rounded-xl border border-slate-200 bg-transparent px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 lg:max-w-xs dark:border-white/10"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {(["All", "Active", "Won", "Lost"] as const).map(
              (item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    filter === item
                      ? "bg-violet-600 text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10"
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-white/10">
          {filteredPositions.length === 0 ? (
            <div className="p-10 text-center">
              <BriefcaseBusiness className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-3 font-semibold">
                No positions found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or filter.
              </p>
            </div>
          ) : (
            filteredPositions.map((position) => {
              const currentValue =
                position.shares * position.currentPrice;

              const profit = currentValue - position.invested;

              return (
                <div
                  key={position.id}
                  className="p-5 transition hover:bg-slate-50 dark:hover:bg-white/[0.02]"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold dark:bg-white/10">
                          {position.ticker}
                        </span>

                        <span className="text-xs text-slate-500">
                          {position.company}
                        </span>

                        <span
                          className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${statusStyles[position.status]}`}
                        >
                          {position.status}
                        </span>
                      </div>

                      <h3 className="mt-3 text-sm font-semibold">
                        {position.question}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span
                          className={
                            position.outcome === "YES"
                              ? "font-bold text-emerald-500"
                              : "font-bold text-red-500"
                          }
                        >
                          {position.outcome}
                        </span>

                        <span>
                          {position.shares.toFixed(2)} shares
                        </span>

                        <span>
                          Avg. {position.averagePrice.toFixed(2)}
                        </span>

                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="h-3 w-3" />
                          {position.deadline}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5 lg:min-w-[240px]">
                      <div>
                        <p className="text-xs text-slate-500">
                          Simulated Value
                        </p>
                        <p className="mt-1 font-bold">
                          {formatUsd(currentValue)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Simulated P/L
                        </p>
                        <p
                          className={`mt-1 font-bold ${
                            profit >= 0
                              ? "text-emerald-500"
                              : "text-red-500"
                          }`}
                        >
                          {profit >= 0 ? "+" : ""}
                          {formatUsd(profit)}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/prediction/markets/${position.id}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold transition hover:border-violet-500 hover:text-violet-500 dark:border-white/10"
                    >
                      View Market
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      <div className="flex items-start gap-2 rounded-xl border border-slate-200 p-4 text-xs leading-5 text-slate-500 dark:border-white/10 dark:text-slate-400">
        <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
        Portfolio calculations use sample prices and illustrative
        settlement values. They are not connected to a live market
        oracle or smart contract.
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0b1020]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <span className="text-violet-500">{icon}</span>
      </div>

      <p className="mt-3 text-2xl font-bold">{value}</p>
    </div>
  );
}