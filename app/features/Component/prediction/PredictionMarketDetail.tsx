"use client";

import { Orbitron } from "next/font/google";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Info,
  ShieldCheck,
} from "lucide-react";

import PredictionChart from "@/app/features/Component/prediction/PredictionChart";
import PredictionOrderPanel from "@/app/features/Component/prediction/PredictionOrderPanel";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type MarketStatus = "Active" | "Upcoming" | "Resolved";

type MarketDetail = {
  id: string;
  ticker: string;
  company: string;
  question: string;
  category: string;
  yesProbability: number;
  volume: string;
  deadline: string;
  status: MarketStatus;
  description: string;
  resolutionSource: string;
  resolutionCriteria: string[];
};

const DEMO_MARKETS: MarketDetail[] = [
  {
    id: "aapl",
    ticker: "AAPL",
    company: "Apple Inc.",
    question: "Will Apple stock close above $250 by December 30, 2026?",
    category: "Technology",
    yesProbability: 62,
    volume: "$125K",
    deadline: "December 30, 2026",
    status: "Active",
    description:
      "This prediction market concerns whether Apple's official closing stock price will be above $250 on the specified resolution date.",
    resolutionSource: "Official NASDAQ market closing data",
    resolutionCriteria: [
      "The reference asset is Apple Inc. (NASDAQ: AAPL).",
      "The final official closing price on December 30, 2026 must be strictly above $250 for YES.",
      "A closing price of $250 or below resolves to NO.",
      "If the market is halted or official data is unavailable, resolution follows the published market rules and may be delayed.",
    ],
  },
  {
    id: "nvda",
    ticker: "NVDA",
    company: "NVIDIA Corporation",
    question: "Will NVIDIA stock close above $200 by December 30, 2026?",
    category: "Technology",
    yesProbability: 71,
    volume: "$248K",
    deadline: "December 30, 2026",
    status: "Active",
    description:
      "This market predicts whether NVIDIA's official closing stock price will be above $200 on the resolution date.",
    resolutionSource: "Official NASDAQ market closing data",
    resolutionCriteria: [
      "The reference asset is NVIDIA Corporation (NASDAQ: NVDA).",
      "The final official closing price on December 30, 2026 must be strictly above $200 for YES.",
      "A closing price of $200 or below resolves to NO.",
      "If official data is unavailable, resolution may be delayed according to the market rules.",
    ],
  },
  {
    id: "tsla",
    ticker: "TSLA",
    company: "Tesla, Inc.",
    question: "Will Tesla stock close above $400 by December 30, 2026?",
    category: "Automotive",
    yesProbability: 48,
    volume: "$98K",
    deadline: "December 30, 2026",
    status: "Active",
    description:
      "This market predicts whether Tesla's official closing stock price will be above $400 on the resolution date.",
    resolutionSource: "Official NASDAQ market closing data",
    resolutionCriteria: [
      "The reference asset is Tesla, Inc. (NASDAQ: TSLA).",
      "The final official closing price on December 30, 2026 must be strictly above $400 for YES.",
      "A closing price of $400 or below resolves to NO.",
      "If official data is unavailable, resolution may be delayed according to the market rules.",
    ],
  },
  {
    id: "msft",
    ticker: "MSFT",
    company: "Microsoft Corporation",
    question: "Will Microsoft stock close above $550 by December 30, 2026?",
    category: "Technology",
    yesProbability: 56,
    volume: "$180K",
    deadline: "December 30, 2026",
    status: "Active",
    description:
      "This market predicts whether Microsoft's official closing stock price will be above $550 on the resolution date.",
    resolutionSource: "Official NASDAQ market closing data",
    resolutionCriteria: [
      "The reference asset is Microsoft Corporation (NASDAQ: MSFT).",
      "The final official closing price on December 30, 2026 must be strictly above $550 for YES.",
      "A closing price of $550 or below resolves to NO.",
      "If official data is unavailable, resolution may be delayed according to the market rules.",
    ],
  },
  {
    id: "jpm",
    ticker: "JPM",
    company: "JPMorgan Chase",
    question: "Will JPMorgan stock close above $300 by December 30, 2026?",
    category: "Finance",
    yesProbability: 54,
    volume: "$76K",
    deadline: "December 30, 2026",
    status: "Active",
    description:
      "This market predicts whether JPMorgan Chase's official closing stock price will be above $300 on the resolution date.",
    resolutionSource: "Official NYSE market closing data",
    resolutionCriteria: [
      "The reference asset is JPMorgan Chase (NYSE: JPM).",
      "The final official closing price on December 30, 2026 must be strictly above $300 for YES.",
      "A closing price of $300 or below resolves to NO.",
      "If official data is unavailable, resolution may be delayed according to the market rules.",
    ],
  },
  {
    id: "coin",
    ticker: "COIN",
    company: "Coinbase Global",
    question: "Will Coinbase stock close above $350 by December 30, 2026?",
    category: "Finance",
    yesProbability: 59,
    volume: "$112K",
    deadline: "December 30, 2026",
    status: "Active",
    description:
      "This market predicts whether Coinbase's official closing stock price will be above $350 on the resolution date.",
    resolutionSource: "Official NASDAQ market closing data",
    resolutionCriteria: [
      "The reference asset is Coinbase Global (NASDAQ: COIN).",
      "The final official closing price on December 30, 2026 must be strictly above $350 for YES.",
      "A closing price of $350 or below resolves to NO.",
      "If official data is unavailable, resolution may be delayed according to the market rules.",
    ],
  },
];

function StatusBadge({ status }: { status: MarketStatus }) {
  const styles: Record<MarketStatus, string> = {
    Active:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    Upcoming:
      "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    Resolved:
      "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function DetailStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0c1220]">
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        {icon}
        {label}
      </div>

      <p className="mt-2 text-lg font-bold">
        {value}
      </p>
    </div>
  );
}

export default function PredictionMarketDetail({
  marketId,
}: {
  marketId: string;
}) {
  const market = DEMO_MARKETS.find(
    (item) => item.id.toLowerCase() === marketId.toLowerCase()
  );

  if (!market) {
    return (
      <section className={`${orbitron.className} mx-auto max-w-xl py-20 text-center`}>
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-200 dark:bg-slate-800">
          <Info size={26} />
        </div>

        <h1 className="text-2xl font-black">
          Market not found
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          The market ID does not exist in the current demo dataset.
        </p>

        <Link
          href="/prediction"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"
        >
          <ArrowLeft size={16} />
          Back to markets
        </Link>
      </section>
    );
  }

  const noProbability = 100 - market.yesProbability;

  return (
    <section className={`${orbitron.className} space-y-6`}>
      {/* BREADCRUMB */}
      <Link
        href="/prediction"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-500"
      >
        <ArrowLeft size={16} />
        Back to markets
      </Link>

      {/* MARKET HEADER */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0c1220] sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-500">
            {market.ticker}
          </span>

          <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {market.category}
          </span>

          <StatusBadge status={market.status} />

          <span className="rounded-lg bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
            DEMO DATA
          </span>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              {market.company}
            </p>

            <h1 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
              {market.question}
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {market.description}
            </p>
          </div>

          <div className="min-w-36 rounded-2xl bg-slate-50 p-4 dark:bg-[#080d18]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Current YES probability
            </p>

            <p className="mt-1 text-3xl font-black text-emerald-500">
              {market.yesProbability}%
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              NO: {noProbability}%
            </p>
          </div>
        </div>
      </div>

      {/* MARKET STATS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <DetailStat
          label="Demo volume"
          value={market.volume}
          icon={<BarChart3 size={15} />}
        />

        <DetailStat
          label="Resolution deadline"
          value={market.deadline}
          icon={<CalendarClock size={15} />}
        />

        <DetailStat
          label="Market status"
          value={market.status}
          icon={<Clock3 size={15} />}
        />
      </div>

      {/* CHART + ORDER PANEL */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0c1220] sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">
                  Probability chart
                </h2>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Historical YES probability · Illustrative data
                </p>
              </div>

              <span className="rounded-lg bg-amber-500/10 px-2 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                DEMO
              </span>
            </div>

            <PredictionChart
              ticker={market.ticker}
              company={market.company}
              yesProbability={market.yesProbability}
            />
          </div>

          {/* MARKET INFORMATION */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0c1220] sm:p-6">
            <div className="flex items-center gap-2">
              <Info size={18} className="text-blue-500" />

              <h2 className="text-lg font-bold">
                Market information
              </h2>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {market.description}
            </p>

            <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-[#080d18]">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Resolution source
              </p>

              <p className="mt-2 text-sm font-semibold">
                {market.resolutionSource}
              </p>
            </div>

            <div className="mt-5">
              <h3 className="text-sm font-bold">
                Resolution criteria
              </h3>

              <ul className="mt-3 space-y-3">
                {market.resolutionCriteria.map((criterion, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-500 dark:text-slate-400"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-blue-500"
                    />

                    {criterion}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RISK DISCLAIMER */}
          <div className="flex items-start gap-3 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
            <ShieldCheck
              size={20}
              className="mt-0.5 shrink-0 text-blue-500"
            />

            <div>
              <h3 className="text-sm font-bold">
                Important information
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
                This is a demonstration prediction market.
                The probability, volume, and historical chart are
                illustrative and are not live market data.
                Prediction positions do not represent ownership
                of the underlying stock or security.
              </p>
            </div>
          </div>
        </div>

        {/* ORDER PANEL */}
        <div className="lg:sticky lg:top-6">
          <PredictionOrderPanel
            ticker={market.ticker}
            yesProbability={market.yesProbability}
            marketStatus={market.status}
          />
        </div>
      </div>

      {/* BOTTOM NAVIGATION */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
        <Link
          href="/prediction"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-500"
        >
          <ArrowLeft size={16} />
          All markets
        </Link>

        <Link
          href="/prediction/portfolio"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold transition hover:border-blue-500 hover:text-blue-500 dark:border-slate-700"
        >
          View portfolio
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}