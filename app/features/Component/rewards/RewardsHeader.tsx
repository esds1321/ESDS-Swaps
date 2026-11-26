"use client";

import Navbar from "@/app/features/Component/layout/Navbar";

import { Gift, Sparkles, Info } from "lucide-react";
import Link from "next/link";

import { RewardsAuthButton } from "./RewardsAuthButton";

export function RewardsHeader() {
  return (
    <div className="space-y-6">
      <Navbar />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
              <Gift className="h-5 w-5 text-primary" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              Rewards
            </h1>
          </div>

          <p className="max-w-xl text-sm text-muted-foreground">
            Earn XP, level up, unlock achievements, and get rewarded
            for being part of the ESDS Swap ecosystem.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <RewardsAuthButton />

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
          >
            <Info className="h-4 w-4" />
            <span>Reward Rules</span>
          </button>

          <Link
            href="/swap"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Sparkles className="h-4 w-4" />
            <span>Earn XP</span>
          </Link>
        </div>
      </div>
    </div>
  );
}