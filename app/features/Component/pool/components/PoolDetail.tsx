"use client";

import { useMemo } from "react";
import { Orbitron } from "next/font/google";
import { usePoolStore } from "../stores/pool-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

/* ==========================================================
   HELPERS
========================================================== */

function compact(value?: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value ?? 0);
}

function percent(value?: number) {
  return `${(value ?? 0).toFixed(2)}%`;
}

function reserve(value: bigint | number | undefined) {
  if (typeof value === "bigint") {
    return Number(value) / 1e18;
  }

  return value ?? 0;
}

/* ==========================================================
   COMPONENT
========================================================== */

interface Props {
  onAddLiquidity?: () => void;
  onRemoveLiquidity?: () => void;
}

export default function PoolDetail({
  onAddLiquidity,
  onRemoveLiquidity,
}: Props) {
  const { selectedPool, realtimePools } = usePoolStore();

  const realtime = selectedPool
    ? realtimePools[selectedPool.poolAddress.toLowerCase()]
    : undefined;

  const stats = useMemo(() => {
    if (!selectedPool) return null;

    return {
      apr: realtime?.totalApr ?? selectedPool.apr,
      tvl: realtime?.tvlUsd ?? selectedPool.tvl,
      volume: realtime?.volume24h ?? selectedPool.volume24h,
      reserve0:
        realtime?.reserve0Formatted ?? reserve(selectedPool.reserve0),

      reserve1:
        realtime?.reserve1Formatted ?? reserve(selectedPool.reserve1),

      feeApr: realtime?.feeApr ?? 0,
      lpPrice: realtime?.lpPriceUsd ?? 0,
      priceChange: realtime?.priceChange24h ?? 0,
      tx24h: realtime?.tx24h,
    };
  }, [selectedPool, realtime]);

  if (!selectedPool || !stats) {
    return (
      <div className={`${orbitron.className} rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-colors duration-300 dark:border-slate-800/60 dark:bg-[#0b0e14] dark:shadow-none sm:p-10`}>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
          Select a Liquidity Pool
        </h3>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:mt-3 sm:text-base">
          Choose one of the pools above to see complete information.
        </p>
      </div>
    );
  }

  return (
    <div className={`${orbitron.className} rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-slate-800/60 dark:bg-[#0b0e14] dark:shadow-none sm:p-8`}>
      {/* HEADER */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            {selectedPool.token0.symbol}/{selectedPool.token1.symbol}
          </h2>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {selectedPool.dex}
          </p>
        </div>

        <div className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-600 dark:bg-blue-500/15 dark:text-blue-400 sm:px-4 sm:py-2 sm:text-base">
          {percent(stats.apr)}
        </div>
      </div>

      {/* METRICS GRID - Diubah menjadi grid-cols-2 untuk mobile */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-3">
        <Metric title="TVL" value={`$${compact(stats.tvl)}`} />

        <Metric title="24H Volume" value={`$${compact(stats.volume)}`} />

        <Metric title="Fee APR" value={percent(stats.feeApr)} />

        <Metric title="LP Price" value={`$${stats.lpPrice.toFixed(2)}`} />

        <Metric title="Price Change" value={`${stats.priceChange.toFixed(2)}%`} />

        <Metric
          title="Transactions"
          value={`${stats.tx24h?.buys ?? 0} / ${stats.tx24h?.sells ?? 0}`}
        />

        <Metric
          title="Reserve"
          value={`${compact(stats.reserve0)} / ${compact(stats.reserve1)}`}
        />

        <Metric title="Chain" value={String(selectedPool.chainId)} />

        <Metric title="Type" value={selectedPool.type} />
      </div>

      {/* ACTION BUTTONS */}
      <div className="mt-6 flex gap-3 sm:mt-8 sm:gap-4">
        <button
          type="button"
          onClick={onAddLiquidity}
          className="flex-1 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 sm:py-3 sm:text-base"
        >
          Add Liquidity
        </button>

        <button
          type="button"
          onClick={onRemoveLiquidity}
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-500/40 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-800/60 dark:bg-[#131823] dark:text-white dark:hover:border-blue-500/40 dark:hover:bg-blue-500/15 dark:hover:text-blue-400 sm:py-3 sm:text-base"
        >
          Remove Liquidity
        </button>
      </div>
    </div>
  );
}

/* ==========================================================
   SUB-COMPONENT
========================================================== */

interface MetricProps {
  title: string;
  value: string;
}

function Metric({ title, value }: MetricProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition-colors dark:border-slate-800/60 dark:bg-[#131823] sm:rounded-2xl sm:p-4">
      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
        {title}
      </p>

      <p className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-white sm:mt-2 sm:text-lg">
        {value}
      </p>
    </div>
  );
}