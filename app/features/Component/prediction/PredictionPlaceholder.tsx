"use client";

import { Orbitron } from "next/font/google";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Clock3,
  Construction,
  History,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type PredictionPlaceholderProps = {
  title: string;
  description: string;
  icon?: "portfolio" | "history" | "markets" | "default";
  backHref?: string;
  backLabel?: string;
  status?: "Coming Soon" | "Under Development" | "Demo";
};

const icons = {
  portfolio: Wallet,
  history: History,
  markets: BarChart3,
  default: Construction,
};

export default function PredictionPlaceholder({
  title,
  description,
  icon = "default",
  backHref = "/prediction",
  backLabel = "Back to Prediction",
  status = "Under Development",
}: PredictionPlaceholderProps) {
  const Icon = icons[icon];

  const statusStyles = {
    "Coming Soon":
      "bg-blue-500/10 text-blue-500 border-blue-500/20",
    "Under Development":
      "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Demo:
      "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  };

  return (
    <section className={`${orbitron.className} mx-auto flex min-h-[65vh] max-w-4xl items-center justify-center py-10`}>

      <div className="relative w-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm dark:border-slate-800 dark:bg-[#0c1220] sm:p-12">

        {/* BACKGROUND EFFECT */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative z-10">

          {/* ICON */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-500/20 bg-blue-500/10 text-blue-500">
            <Icon size={36} strokeWidth={1.7} />
          </div>

          {/* STATUS */}
          <div className="mt-6 flex justify-center">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${statusStyles[status]}`}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
              {status}
            </span>
          </div>

          {/* TITLE */}
          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
            {title}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
            {description}
          </p>

          {/* FEATURES */}
          <div className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-2">

            <FeatureItem
              icon={<ShieldCheck size={17} />}
              title="Secure architecture"
              description="Designed with security in mind."
            />

            <FeatureItem
              icon={<Sparkles size={17} />}
              title="ESDS ecosystem"
              description="Part of the ESDS Prediction platform."
            />

            <FeatureItem
              icon={<BarChart3 size={17} />}
              title="Market analytics"
              description="Market insights and statistics."
            />

            <FeatureItem
              icon={<Clock3 size={17} />}
              title="Development"
              description="Features are being prepared."
            />

          </div>

          {/* BUTTONS */}
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

            <Link
              href={backHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              <ArrowLeft size={16} />
              {backLabel}
            </Link>

            <Link
              href="/prediction"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 transition hover:border-blue-500 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300"
            >
              Explore markets
              <ArrowRight size={16} />
            </Link>

          </div>

          {/* DISCLAIMER */}
          <p className="mt-8 text-[11px] leading-5 text-slate-400">
            ESDS Prediction is currently in development and demo mode.
            No real-money transactions or payouts are available.
          </p>

        </div>
      </div>
    </section>
  );
}

/* =========================================
   FEATURE ITEM
========================================= */

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#080d18]">
      <span className="mt-0.5 text-blue-500">
        {icon}
      </span>

      <div>
        <h3 className="text-xs font-bold">
          {title}
        </h3>

        <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}