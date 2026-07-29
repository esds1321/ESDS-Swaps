"use client";

import { useMemo } from "react";
import { usePoolStore } from "../stores/pool-store";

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
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 text-center dark:border-white/10 dark:bg-slate-900/60">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
          Select a Liquidity Pool
        </h3>

        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-500 dark:text-slate-400">
          Choose one of the pools above to see complete information.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-white/10 dark:bg-slate-900/60">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {selectedPool.token0.symbol}/{selectedPool.token1.symbol}
          </h2>

          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            {selectedPool.dex}
          </p>
        </div>

        <div className="rounded-full bg-cyan-500/10 px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base font-semibold text-cyan-400">
          {percent(stats.apr)}
        </div>
      </div>

      {/* METRICS GRID - Diubah menjadi grid-cols-2 untuk mobile */}
      <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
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
      <div className="mt-6 sm:mt-8 flex gap-3 sm:gap-4">
        <button
          onClick={onAddLiquidity}
          className="flex-1 rounded-xl bg-cyan-600 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-cyan-500"
        >
          Add Liquidity
        </button>

        <button
          onClick={onRemoveLiquidity}
          className="flex-1 rounded-xl border border-slate-300 py-2.5 sm:py-3 text-sm sm:text-base font-semibold transition-colors hover:bg-slate-50 dark:border-white/10 dark:hover:bg-slate-800"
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
    <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 p-3 sm:p-4 dark:border-white/10">
      <p className="truncate text-[11px] sm:text-xs text-slate-500">
        {title}
      </p>

      <p className="mt-1 sm:mt-2 truncate text-sm sm:text-lg font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}