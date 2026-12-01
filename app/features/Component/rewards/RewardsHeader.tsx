"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";
import Link from "next/link";

import Navbar from "@/app/features/Component/layout/Navbar";

import {
  Gift,
  Sparkles,
  Info,
  X,
  Zap,
  Trophy,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export function RewardsHeader() {
  const [showRules, setShowRules] = useState(false);

  return (
    <div className={`${orbitron.className} space-y-6`}>
      {/* NAVBAR */}
      <Navbar />

      {/* QUEST HERO */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800/70 dark:bg-[#0f131c]">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-blue-500/5 blur-3xl" />

        <div className="relative p-5 sm:p-7 lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* TITLE */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-100 dark:bg-blue-500/10 px-3 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />

                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-700 dark:text-blue-400">
                  ESDS Rewards Program
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                  <Gift className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>

                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    Quest Center
                  </h1>

                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Explore · Complete · Earn
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Complete activities across the ESDS Swap ecosystem,
                earn experience points, level up, and unlock
                exclusive achievements.
              </p>

              {/* ACTIONS */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/swap"
                  className="
                    inline-flex items-center justify-center gap-2
                    rounded-xl bg-blue-600 px-5 py-3
                    text-sm font-bold text-white
                    shadow-sm transition-all duration-200
                    hover:bg-blue-700 hover:shadow-lg
                    active:scale-[0.98]
                    dark:bg-blue-500 dark:hover:bg-blue-600
                  "
                >
                  <Zap className="h-4 w-4" />
                  Start Earning XP
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setShowRules(true)}
                  className="
                    inline-flex items-center justify-center gap-2
                    rounded-xl border border-slate-200
                    bg-white px-5 py-3
                    text-sm font-semibold text-slate-700
                    transition-colors hover:bg-slate-100
                    dark:border-slate-800/70
                    dark:bg-[#131823] dark:text-slate-200
                    dark:hover:bg-[#1a2130]
                  "
                >
                  <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  Quest Rules
                </button>
              </div>
            </div>

            {/* QUEST DECORATION */}
            <div className="hidden shrink-0 lg:block">
              <div className="relative flex h-44 w-44 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-blue-500/10" />
                <div className="absolute inset-4 rounded-full border border-dashed border-blue-500/20" />
                <div className="absolute inset-8 rounded-full bg-blue-500/5 blur-xl" />

                <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-500/20 bg-blue-500/10 shadow-xl shadow-blue-500/5">
                  <Trophy className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                </div>

                <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-500/10">
                  <Sparkles className="h-4 w-4 text-yellow-500" />
                </div>

                <div className="absolute bottom-5 left-4 flex h-9 w-9 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM BENEFITS */}
          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 dark:border-slate-800/70 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-500/10">
                <Zap className="h-4 w-4 text-yellow-500" />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Earn XP
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Get rewarded for activities
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/10">
                <Trophy className="h-4 w-4 text-purple-500" />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Unlock Badges
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Collect exclusive achievements
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-500/10">
                <ShieldCheck className="h-4 w-4 text-green-500" />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  On-chain Ecosystem
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Participate in ESDS Swap
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUEST RULES MODAL */}
      {showRules && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setShowRules(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quest-rules-title"
            className="
              w-full max-w-md overflow-hidden rounded-2xl
              border border-slate-200 bg-white shadow-2xl
              dark:border-slate-800 dark:bg-[#131823]
            "
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800/70">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>

                <div>
                  <h2
                    id="quest-rules-title"
                    className="text-base font-bold text-slate-900 dark:text-white"
                  >
                    Quest Rules
                  </h2>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    ESDS Rewards Guidelines
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowRules(false)}
                aria-label="Close quest rules"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-[#1a2130]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <RuleItem
                number="01"
                title="Complete Activities"
                description="Participate in eligible ESDS Swap activities to earn XP."
              />

              <RuleItem
                number="02"
                title="Earn Experience Points"
                description="XP rewards are recorded in your rewards history after successful verification."
              />

              <RuleItem
                number="03"
                title="Unlock Achievements"
                description="Reach achievement requirements to unlock exclusive badges."
              />

              <RuleItem
                number="04"
                title="Use Your Own Wallet"
                description="Connect your wallet to access your personal rewards and quest progress."
              />

              <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Rewards and XP are subject to backend verification
                  and the eligibility rules of each activity.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 p-4 dark:border-slate-800/70">
              <button
                type="button"
                onClick={() => setShowRules(false)}
                className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-blue-500"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// RULE ITEM
// --------------------------------------------------

function RuleItem({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-[10px] font-bold text-blue-600 dark:text-blue-400">
        {number}
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}