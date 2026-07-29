"use client";

import { useMemo } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Droplets,
  Activity,
} from "lucide-react";

import type { PoolItem } from "../types/pool";
import { usePoolStore } from "../stores/pool-store";

interface Props {
  pool: PoolItem;
  selected?: boolean;
  onSelect?: (pool: PoolItem) => void;
}

/* ==========================================================
   HELPERS
========================================================== */

function formatCompact(value?: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value ?? 0);
}

/* ==========================================================
   COMPONENT
========================================================== */

export default function PoolSelectorCard({
  pool,
  selected = false,
  onSelect,
}: Props) {
  /* ==========================================================
      REALTIME
  ========================================================== */

  const realtime = usePoolStore(
    (state) =>
      state.realtimePools[
        pool.poolAddress.toLowerCase()
      ],
  );

  /* ==========================================================
      STATS
  ========================================================== */

  const stats = useMemo(() => {
    return {
      tvl:
        realtime?.tvlUsd ??
        pool.tvl,

      volume24h:
        realtime?.volume24h ??
        pool.volume24h,

      apr:
        realtime?.totalApr ??
        pool.apr,
    };
  }, [pool, realtime]);

  /* ==========================================================
      LOGOS
  ========================================================== */

  const token0Logo = useMemo(
    () =>
      pool.token0.logoURI ??
      "/tokens/default.png",
    [pool.token0.logoURI],
  );

  const token1Logo = useMemo(
    () =>
      pool.token1.logoURI ??
      "/tokens/default.png",
    [pool.token1.logoURI],
  );

  /* ==========================================================
      RENDER
  ========================================================== */

  return (
    <button
      type="button"
      onClick={() => onSelect?.(pool)}
      className={`
        group
        w-full
        rounded-2xl
        border
        p-4
        text-left
        transition-all
        duration-200
        ${
          selected
            ? "border-cyan-500 bg-cyan-50 shadow-lg shadow-cyan-200/50 dark:border-cyan-400 dark:bg-cyan-500/10 dark:shadow-cyan-900/20"
            : "border-slate-200 bg-white hover:border-cyan-400 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-500/50 dark:hover:bg-slate-800/80"
        }
      `}
    >
      {/* ====================================================== */}
      {/* HEADER */}
      {/* ====================================================== */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-16">
            <Image
              src={token0Logo}
              alt={pool.token0.symbol}
              width={42}
              height={42}
              className="rounded-full border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
            />

            <Image
              src={token1Logo}
              alt={pool.token1.symbol}
              width={42}
              height={42}
              className="absolute left-6 top-0 rounded-full border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {pool.token0.symbol} / {pool.token1.symbol}
            </h3>

            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{pool.dex}</span>

              <span>•</span>

              <span>{pool.type ?? "Volatile"}</span>
            </div>
          </div>
        </div>

        <ArrowRight
          size={18}
          className={`
            transition-all
            duration-200
            group-hover:translate-x-1
            ${
              selected
                ? "text-cyan-500 dark:text-cyan-400"
                : "text-slate-400 group-hover:text-cyan-500 dark:text-slate-500 dark:group-hover:text-cyan-400"
            }
          `}
        />
      </div>

      {/* ====================================================== */}
      {/* STATS */}
      {/* ====================================================== */}

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <div className="mb-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Droplets size={13} />
            TVL
          </div>

          <p className="font-semibold text-slate-900 dark:text-white">
            ${formatCompact(stats.tvl)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <div className="mb-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Activity size={13} />
            Volume
          </div>

          <p className="font-semibold text-slate-900 dark:text-white">
            ${formatCompact(stats.volume24h)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <div className="mb-1 text-xs text-slate-500 dark:text-slate-400">
            APR
          </div>

          <p className="font-semibold text-cyan-600 dark:text-cyan-400">
            {stats.apr.toFixed(2)}%
          </p>
        </div>
      </div>
    </button>
  );
}