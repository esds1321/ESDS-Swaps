"use client";

import { Orbitron } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Clock3,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type PredictionHeaderProps = {
  title?: string;
  description?: string;
  showPortfolio?: boolean;
  showNavigation?: boolean;
};

const navigation = [
  {
    label: "Markets",
    href: "/prediction",
    icon: BarChart3,
  },
  {
    label: "Portfolio",
    href: "/prediction/portfolio",
    icon: Wallet,
  },
  {
    label: "History",
    href: "/prediction/history",
    icon: Clock3,
  },
];

export default function PredictionHeader({
  title = "Prediction Markets",
  description = "Explore stock-market prediction markets powered by the ESDS ecosystem.",
  showPortfolio = true,
  showNavigation = true,
}: PredictionHeaderProps) {
  const pathname = usePathname();

  const visibleNavigation = navigation.filter(
    (item) => showPortfolio || item.href !== "/prediction/portfolio"
  );

  return (
    <section className={`${orbitron.className} mb-8`}>
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1220]">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative z-10 p-6 sm:p-8">
          {/* Badges */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-500">
              <Sparkles size={14} />
              ESDS PREDICTION
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
              <Activity size={13} />
              DEMO MODE
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Base Ecosystem
            </span>
          </div>

          {/* Main content */}
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                {title}
              </h1>

              <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
                {description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={15} />
                  Stock prediction markets
                </span>

                <span className="flex items-center gap-2">
                  <ShieldCheck size={15} />
                  Simulation only
                </span>

                <span className="flex items-center gap-2">
                  <Activity size={15} />
                  Illustrative data
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              {showPortfolio && (
                <Link
                  href="/prediction/portfolio"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-500/40 hover:text-blue-500 dark:border-slate-700 dark:bg-[#080d18] dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Wallet size={16} />
                  Portfolio
                  <ArrowUpRight size={14} />
                </Link>
              )}

              <span className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20">
                <ShieldCheck size={16} />
                No real transactions
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {showNavigation && (
        <nav
          aria-label="Prediction navigation"
          className="mt-4 flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-[#0c1220]"
        >
          {visibleNavigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/prediction"
                ? pathname === "/prediction"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                }`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </section>
  );
}