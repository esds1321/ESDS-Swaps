"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Orbitron } from "next/font/google";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Clock3,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type Category = "All" | "Technology" | "Finance" | "Automotive";

type MarketStatus = "Active" | "Upcoming" | "Resolved";

type Market = {
  id: string;
  ticker: string;
  company: string;
  category: Exclude<Category, "All">;
  question: string;
  yesProbability: number;
  volume: string;
  deadline: string;
  status: MarketStatus;
};

const categories: Category[] = [
  "All",
  "Technology",
  "Finance",
  "Automotive",
];

const markets: Market[] = [
  {
    id: "aapl",
    ticker: "AAPL",
    company: "Apple Inc.",
    category: "Technology",
    question:
      "Will Apple stock close above $250 by December 30, 2026?",
    yesProbability: 62,
    volume: "$125K",
    deadline: "30 Dec 2026",
    status: "Active",
  },
  {
    id: "nvda",
    ticker: "NVDA",
    company: "NVIDIA Corporation",
    category: "Technology",
    question:
      "Will NVIDIA stock close above $200 by December 30, 2026?",
    yesProbability: 71,
    volume: "$248K",
    deadline: "30 Dec 2026",
    status: "Active",
  },
  {
    id: "tsla",
    ticker: "TSLA",
    company: "Tesla, Inc.",
    category: "Automotive",
    question:
      "Will Tesla stock close above $400 by December 30, 2026?",
    yesProbability: 48,
    volume: "$98K",
    deadline: "30 Dec 2026",
    status: "Active",
  },
  {
    id: "msft",
    ticker: "MSFT",
    company: "Microsoft Corporation",
    category: "Technology",
    question:
      "Will Microsoft stock close above $550 by December 30, 2026?",
    yesProbability: 56,
    volume: "$180K",
    deadline: "30 Dec 2026",
    status: "Active",
  },
  {
    id: "jpm",
    ticker: "JPM",
    company: "JPMorgan Chase",
    category: "Finance",
    question:
      "Will JPMorgan stock close above $300 by December 30, 2026?",
    yesProbability: 54,
    volume: "$76K",
    deadline: "30 Dec 2026",
    status: "Active",
  },
  {
    id: "coin",
    ticker: "COIN",
    company: "Coinbase Global",
    category: "Finance",
    question:
      "Will Coinbase stock close above $350 by December 30, 2026?",
    yesProbability: 59,
    volume: "$112K",
    deadline: "30 Dec 2026",
    status: "Active",
  },
];

type StatusFilter = "All" | "Active" | "Upcoming";

export default function PredictionDashboard() {
  const [category, setCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] =
    useState<StatusFilter>("All");

  const filteredMarkets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return markets.filter((market) => {
      const matchesCategory =
        category === "All" || market.category === category;

      const matchesSearch =
        !query ||
        market.ticker.toLowerCase().includes(query) ||
        market.company.toLowerCase().includes(query) ||
        market.question.toLowerCase().includes(query);

      const matchesStatus =
        selectedStatus === "All" ||
        market.status === selectedStatus;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesStatus
      );
    });
  }, [category, search, selectedStatus]);

  const activeMarkets = markets.filter(
    (market) => market.status === "Active"
  ).length;

  const categoryCount = new Set(
    markets.map((market) => market.category)
  ).size;

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setSelectedStatus("All");
  }

  return (
    <div
      suppressHydrationWarning
      className={`${orbitron.className} min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#050816] dark:text-white`}
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* HEADER */}
        <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-500">
              <Sparkles size={14} />
              ESDS PREDICTION
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Prediction Markets
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
              Explore hypothetical YES and NO positions
              based on stock-market events. Analyze
              illustrative probabilities in the ESDS
              Prediction environment.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-2.5 text-xs font-bold text-amber-600 dark:text-amber-400 md:self-auto">
            <Activity size={15} />
            SIMULATION MODE
          </div>
        </section>

        {/* STATISTICS */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Available markets"
            value={String(markets.length)}
            description="Illustrative markets"
            icon={<BarChart3 size={19} />}
          />

          <StatCard
            label="Market categories"
            value={String(categoryCount)}
            description="Technology, Finance, Automotive"
            icon={<TrendingUp size={19} />}
          />

          <StatCard
            label="Active markets"
            value={String(activeMarkets)}
            description="Demo market status"
            icon={<Activity size={19} />}
          />

          <StatCard
            label="Settlement asset"
            value="USDC"
            description="Planned on Base · Not enabled"
            icon={<Wallet size={19} />}
          />
        </section>

        {/* MARKET TOOLBAR */}
        <section className="mb-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-xl font-bold">
                Explore markets
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Browse available prediction questions
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search ticker or company..."
                aria-label="Search prediction markets"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm outline-none transition focus:border-blue-500 dark:border-slate-800 dark:bg-[#0c1220]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* CATEGORY FILTER */}
        <section
          className="mb-4 flex flex-wrap gap-2"
          aria-label="Market categories"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                category === item
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "border border-slate-200 bg-white text-slate-500 hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0c1220] dark:text-slate-400"
              }`}
            >
              {item}
            </button>
          ))}
        </section>

        {/* STATUS FILTER */}
        <section className="mb-6 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-semibold text-slate-400">
            Market status
          </span>

          {(["All", "Active", "Upcoming"] as const).map(
            (status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                aria-pressed={selectedStatus === status}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedStatus === status
                    ? "bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white"
                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                }`}
              >
                {status}
              </button>
            )
          )}
        </section>

        {/* MARKET COUNT */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredMarkets.length} of {markets.length} markets
          </p>

          <span className="text-xs text-slate-400">
            Sample data only
          </span>
        </div>

        {/* MARKET GRID */}
        {filteredMarkets.length > 0 ? (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredMarkets.map((market) => (
              <MarketCard
                key={market.id}
                market={market}
              />
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center dark:border-slate-700">
            <Search
              size={30}
              className="mx-auto mb-3 text-slate-400"
            />

            <h3 className="font-semibold">
              No markets found
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try another ticker, company, or category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm font-semibold text-blue-500 hover:text-blue-400"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* DISCLAIMER */}
        <section className="mt-10 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={22}
              className="mt-0.5 shrink-0 text-blue-500"
            />

            <div>
              <h3 className="font-bold">
                Prediction simulation environment
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                This environment uses illustrative sample data.
                Market probabilities and volumes are not live
                exchange information. No real money, USDC deposits,
                stock ownership, or payouts are involved.
                Real-money functionality requires legal review,
                jurisdiction restrictions, oracle infrastructure,
                and smart contract security audits.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER NAVIGATION */}
        <section className="mt-8 grid gap-3 sm:grid-cols-2">
          <FooterLink
            href="/prediction/portfolio"
            title="My Portfolio"
            description="View simulated positions"
          />

          <FooterLink
            href="/prediction/history"
            title="Prediction History"
            description="Review previous activity"
          />
        </section>
      </div>
    </div>
  );
}

/* STAT CARD */

function StatCard({
  label,
  value,
  description,
  icon,
}: {
  label: string;
  value: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-500/30 dark:border-slate-800 dark:bg-[#0c1220]">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {label}
        </span>

        <span className="text-blue-500">
          {icon}
        </span>
      </div>

      <h3 className="text-2xl font-bold">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

/* MARKET CARD */

function MarketCard({ market }: { market: Market }) {
  const yesProbability = Math.min(
    100,
    Math.max(0, market.yesProbability)
  );

  const noProbability = 100 - yesProbability;

  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/5 dark:border-slate-800 dark:bg-[#0c1220] dark:hover:border-blue-500/40">
      {/* STOCK HEADER */}
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-sm font-bold text-blue-500">
            {market.ticker.slice(0, 2)}
          </div>

          <div>
            <h3 className="font-bold">
              {market.ticker}
            </h3>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {market.company}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          {market.category}
        </span>
      </div>

      {/* QUESTION */}
      <h4 className="min-h-[52px] text-base font-semibold leading-6">
        {market.question}
      </h4>

      {/* PROBABILITY */}
      <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-[#080d18]">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Illustrative probability
          </span>

          <span className="text-xs font-bold text-blue-500">
            DEMO
          </span>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-bold text-emerald-500">
            YES {yesProbability}%
          </span>

          <span className="text-sm font-bold text-red-500">
            NO {noProbability}%
          </span>
        </div>

        <div className="flex h-2 overflow-hidden rounded-full bg-red-500/80">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${yesProbability}%` }}
          />
        </div>
      </div>

      {/* MARKET INFO */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <p className="text-[11px] text-slate-400">
            Demo volume
          </p>

          <p className="mt-1 text-sm font-semibold">
            {market.volume}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-slate-400">
            Demo deadline
          </p>

          <p className="mt-1 flex items-center gap-1 text-sm font-semibold">
            <Clock3 size={13} className="text-slate-400" />
            {market.deadline}
          </p>
        </div>
      </div>

      {/* STATUS */}
      <div className="mt-4 flex items-center justify-between">
        <span
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            market.status === "Active"
              ? "text-emerald-500"
              : market.status === "Upcoming"
                ? "text-blue-500"
                : "text-slate-500"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {market.status}
        </span>

        <span className="text-[10px] text-slate-400">
          Simulated market
        </span>
      </div>

      {/* ACTION */}
      <Link
        href={`/prediction/markets/${market.id}`}
        className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl border border-blue-500/30 text-sm font-semibold text-blue-500 transition hover:bg-blue-600 hover:text-white"
      >
        Explore market
        <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}

/* FOOTER LINK */

function FooterLink({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0c1220]"
    >
      <div>
        <p className="font-semibold">
          {title}
        </p>

        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>

      <ArrowUpRight
        size={18}
        className="text-slate-400 transition group-hover:text-blue-500"
      />
    </Link>
  );
}