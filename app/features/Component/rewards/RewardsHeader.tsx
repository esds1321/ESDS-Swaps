"use client";

import Navbar from "@/app/features/Component/layout/Navbar";

import { Gift, Sparkles, Info } from "lucide-react";
import Link from "next/link";

export function RewardsHeader() {
  return (
    <div className="space-y-6">
      {/* Navbar */}
      <Navbar />

      {/* Rewards Header */}
      <div className="flex flex-col gap-4 px-1 sm:flex-row sm:items-center sm:justify-between">
        {/* Rewards Title */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
              <Gift className="h-5 w-5 text-primary" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Rewards
            </h1>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Earn XP, level up, unlock achievements, and get rewarded
            for being part of the ESDS Swap ecosystem.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Reward Rules */}
          <button
            type="button"
            className="
              inline-flex items-center gap-2
              rounded-xl border
              border-slate-200 dark:border-slate-800/60
              bg-white dark:bg-[#131823]
              px-4 py-2.5
              text-sm font-medium
              text-slate-700 dark:text-slate-200
              transition-all duration-200
              hover:bg-slate-100 dark:hover:bg-[#1a2130]
              hover:border-slate-300 dark:hover:border-slate-700
              active:scale-[0.98]
            "
          >
            <Info className="h-4 w-4 text-muted-foreground" />
            <span>Reward Rules</span>
          </button>

          {/* Earn XP */}
          <Link
            href="/swap"
            className="
              inline-flex items-center gap-2
              rounded-xl
              bg-primary
              px-4 py-2.5
              text-sm font-medium
              text-primary-foreground
              transition-all duration-200
              hover:opacity-90
              active:scale-[0.98]
            "
          >
            <Sparkles className="h-4 w-4" />
            <span>Earn XP</span>
          </Link>
        </div>
      </div>
    </div>
  );
}