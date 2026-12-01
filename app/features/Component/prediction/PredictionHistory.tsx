"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Clock3,
  Search,
  History,
  TrendingUp,
  TrendingDown,
  Filter,
  X,
  ExternalLink,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type TradeStatus = "Won" | "Lost" | "Pending";
type Outcome = "YES" | "NO";

type PredictionTrade = {
  id: string;
  ticker: string;
  company: string;
  question: string;
  outcome: Outcome;
  amount: number;
  averagePrice: number;
  payout: number | null;
  status: TradeStatus;
  date: string;
};

const demoTrades: PredictionTrade[] = [
  {
    id: "trade-001",
    ticker: "AAPL",
    company: "Apple Inc.",
    question: "Will Apple close higher than its opening price?",
    outcome: "YES",
    amount: 50,
    averagePrice: 0.62,
    payout: 80.65,
    status: "Won",
    date: "2026-11-28 14:30",
  },
  {
    id: "trade-002",
    ticker: "NVDA",
    company: "NVIDIA Corporation",
    question: "Will NVIDIA close higher than its opening price?",
    outcome: "NO",
    amount: 35,
    averagePrice: 0.29,
    payout: 0,
    status: "Lost",
    date: "2026-11-27 10:15",
  },
  {
    id: "trade-003",
    ticker: "TSLA",
    company: "Tesla, Inc.",
    question: "Will Tesla close higher than its opening price?",
    outcome: "YES",
    amount: 25,
    averagePrice: 0.48,
    payout: null,
    status: "Pending",
    date: "2026-11-29 09:45",
  },
  {
    id: "trade-004",
    ticker: "MSFT",
    company: "Microsoft Corporation",
    question: "Will Microsoft close higher than its opening price?",
    outcome: "YES",
    amount: 40,
    averagePrice: 0.56,
    payout: 71.43,
    status: "Won",
    date: "2026-11-26 16:20",
  },
  {
    id: "trade-005",
    ticker: "COIN",
    company: "Coinbase Global",
    question: "Will Coinbase close higher than its opening price?",
    outcome: "NO",
    amount: 30,
    averagePrice: 0.41,
    payout: 0,
    status: "Lost",
    date: "2026-11-25 11:00",
  },
];

type StatusFilter = "All" | TradeStatus;

export default function PredictionHistory() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [search, setSearch] = useState("");

  const filteredTrades = useMemo(() => {
    const query = search.trim().toLowerCase();

    return demoTrades.filter((trade) => {
      const matchesStatus =
        statusFilter === "All" || trade.status === statusFilter;

      const matchesSearch =
        !query ||
        trade.ticker.toLowerCase().includes(query) ||
        trade.company.toLowerCase().includes(query) ||
        trade.question.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, search]);

  const totalTrades = demoTrades.length;

  const totalVolume = demoTrades.reduce(
    (total, trade) => total + trade.amount,
    0
  );

  const settledTrades = demoTrades.filter(
    (trade) => trade.status !== "Pending"
  );

  const totalPayout = settledTrades.reduce(
    (total, trade) => total + (trade.payout ?? 0),
    0
  );

  const settledVolume = settledTrades.reduce(
    (total, trade) => total + trade.amount,
    0
  );

  const simulatedProfit = totalPayout - settledVolume;

  return (
    <section className={`${orbitron.className} space-y-6`}>

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-blue-500">
            <History size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Prediction Activity
            </span>
          </div>

          <h2 className="text-2xl font-bold">
            Trading History
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Review your previous simulated prediction positions.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 self-start rounded-lg bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-600 dark:text-amber-400">
          <Clock3 size={14} />
          DEMO HISTORY
        </span>
      </div>

      {/* SUMMARY */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <SummaryCard
          label="Total positions"
          value={String(totalTrades)}
          description="Simulated positions"
          icon={<History size={19} />}
        />

        <SummaryCard
          label="Total demo volume"
          value={`$${totalVolume.toFixed(2)}`}
          description="Illustrative amounts"
          icon={<TrendingUp size={19} />}
        />

        <SummaryCard
          label="Simulated payout"
          value={`$${totalPayout.toFixed(2)}`}
          description="Settled demo positions"
          icon={<ArrowUpRight size={19} />}
        />

        <SummaryCard
          label="Simulated P/L"
          value={`${simulatedProfit >= 0 ? "+" : "-"}$${Math.abs(simulatedProfit).toFixed(2)}`}
          description="Illustrative result only"
          icon={
            simulatedProfit >= 0 ? (
              <TrendingUp size={19} />
            ) : (
              <TrendingDown size={19} />
            )
          }
          positive={simulatedProfit >= 0}
        />

      </div>

      {/* FILTERS */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex flex-wrap items-center gap-2">
          <Filter size={16} className="mr-1 text-slate-400" />

          {(["All", "Won", "Lost", "Pending"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                statusFilter === status
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-[#0c1220] dark:text-slate-400"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search stock..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-[#0c1220]"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1220]">

        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h3 className="font-bold">
            Position history
          </h3>

          <span className="text-xs text-slate-400">
            {filteredTrades.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-slate-50 text-xs text-slate-500 dark:bg-[#080d18] dark:text-slate-400">
              <tr>
                <th className="px-5 py-4 font-semibold">Market</th>
                <th className="px-5 py-4 font-semibold">Position</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Avg. price</th>
                <th className="px-5 py-4 font-semibold">Payout</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">

              {filteredTrades.map((trade) => (
                <tr
                  key={trade.id}
                  className="transition hover:bg-slate-50 dark:hover:bg-[#111a2b]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-xs font-bold text-blue-500">
                        {trade.ticker.slice(0, 2)}
                      </div>

                      <div>
                        <p className="text-sm font-bold">
                          {trade.ticker}
                        </p>
                        <p className="text-xs text-slate-400">
                          {trade.company}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                        trade.outcome === "YES"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {trade.outcome === "YES" ? (
                        <ArrowUpRight size={13} />
                      ) : (
                        <ArrowDownLeft size={13} />
                      )}
                      {trade.outcome}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold">
                    ${trade.amount.toFixed(2)}
                  </td>

                  <td className="px-5 py-4 text-sm">
                    {(trade.averagePrice * 100).toFixed(0)}¢
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold">
                    {trade.payout === null
                      ? "—"
                      : `$${trade.payout.toFixed(2)}`}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={trade.status} />
                  </td>

                  <td className="px-5 py-4 text-xs text-slate-500 dark:text-slate-400">
                    {trade.date}
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {filteredTrades.length === 0 && (
          <div className="py-16 text-center">
            <History
              size={30}
              className="mx-auto mb-3 text-slate-400"
            />

            <h3 className="font-semibold">
              No history found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or status filter.
            </p>
          </div>
        )}

      </div>

      {/* DISCLAIMER */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
        <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
          <strong className="text-amber-600 dark:text-amber-400">
            Demo data:
          </strong>{" "}
          All positions, amounts, payouts, and results shown here are
          illustrative. They are not real transactions, USDC balances,
          or actual financial returns.
        </p>
      </div>

      <div className="flex justify-end">
        <Link
          href="/prediction"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-500 hover:text-blue-400"
        >
          Back to markets
          <ExternalLink size={15} />
        </Link>
      </div>

    </section>
  );
}

/* =========================================
   SUMMARY CARD
========================================= */

function SummaryCard({
  label,
  value,
  description,
  icon,
  positive,
}: {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0c1220]">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {label}
        </p>

        <span
          className={
            positive === undefined
              ? "text-blue-500"
              : positive
                ? "text-emerald-500"
                : "text-red-500"
          }
        >
          {icon}
        </span>
      </div>

      <h3 className="text-2xl font-bold tracking-tight">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

/* =========================================
   STATUS BADGE
========================================= */

function StatusBadge({ status }: { status: TradeStatus }) {
  const styles: Record<TradeStatus, string> = {
    Won: "bg-emerald-500/10 text-emerald-500",
    Lost: "bg-red-500/10 text-red-500",
    Pending: "bg-amber-500/10 text-amber-500",
  };

  return (
    <span
      className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold ${styles[status]}`}
    >
      {status}
    </span>
  );
}