"use client";

import { memo, useMemo } from "react";
import { Orbitron } from "next/font/google";
import Image from "next/image";
import { getChain } from "../utils/chain";
import type { PoolItem } from "../types/pool";
import { usePoolStore } from "../stores/pool-store"; // Sesuaikan path ini dengan letak file pool-store.ts Anda

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Props {
  pool: PoolItem;
  active?: boolean;
  onClick?: () => void;
  onAddLiquidity?: () => void;
  onRemoveLiquidity?: () => void;
}

/* ============================================================
HELPERS
============================================================ */

const compactFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 2,
});

function formatCompact(value?: number) {
  return compactFormatter.format(value ?? 0);
}

function formatPercent(value?: number) {
  return `${(value ?? 0).toFixed(2)}%`;
}

function formatReserve(value: bigint | number | undefined) {
  if (typeof value === "bigint") {
    return Number(value) / 1e18;
  }
  return value ?? 0;
}

/* ============================================================
COMPONENT
============================================================ */

function PoolCard({
  pool,
  active = false,
  onClick,
  onAddLiquidity,
  onRemoveLiquidity,
}: Props) {
  /**
- ============================================================
- REALTIME SYNC
- ============================================================
   */
  const poolKey = useMemo(
    () => pool.poolAddress.toLowerCase(),
    [pool.poolAddress]
  );

  const realtime = usePoolStore(
    (state) => state.realtimePools[poolKey]
  );

  /**
- ============================================================
- LOGO
- ============================================================
   */
  const token0Logo =
    pool.token0.logoURI || "/tokens/default.png";

  const token1Logo =
    pool.token1.logoURI || "/tokens/default.png";

  /**
- ============================================================
- STATS CALCULATIONS (MEMOIZED)
- ============================================================
   */
  const stats = useMemo(() => {
    return {
      apr: realtime?.totalApr ?? pool.apr,
      tvl: realtime?.tvlUsd ?? pool.tvl,
      volume24h: realtime?.volume24h ?? pool.volume24h,
      reserve0: realtime?.reserve0Formatted ?? formatReserve(pool.reserve0),
      reserve1: realtime?.reserve1Formatted ?? formatReserve(pool.reserve1),
      feeApr: realtime?.feeApr ?? 0,
      lpPrice: realtime?.lpPriceUsd ?? 0,
      priceChange: realtime?.priceChange24h ?? 0,
      tx24h: realtime?.tx24h,
    };
  }, [
    pool.apr,
    pool.tvl,
    pool.volume24h,
    pool.reserve0,
    pool.reserve1,
    realtime,
  ]);

  /**
- ============================================================
- CHAIN RESOLVER
- ============================================================
   */
  const chain = useMemo(
    () => getChain(pool.chainId),
    [pool.chainId]
  );

  return (
    <div
      onClick={onClick}
      className={`${orbitron.className}
        group
        flex
        h-full
        cursor-pointer
        flex-col
        rounded-3xl
        border
        p-6
        transition-all
        duration-300
        ${
          active
            ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/10 dark:border-blue-500 dark:bg-blue-500/15"
            : "border-slate-200 bg-white hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl dark:border-slate-800/60 dark:bg-[#0b0e14]"
        }
      `}
    >
      {/* ================================================= HEADER ================================================= */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="relative h-12 w-16">
            <Image
              loading="lazy"
              src={token0Logo}
              alt={pool.token0.symbol}
              width={42}
              height={42}
              className="rounded-full border border-slate-200 bg-white dark:border-slate-700"
            />
            <Image
              loading="lazy"
              src={token1Logo}
              alt={pool.token1.symbol}
              width={42}
              height={42}
              className="absolute left-6 top-0 rounded-full border border-slate-200 bg-white dark:border-slate-700"
            />
          </div>

          <div className="ml-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {pool.token0.symbol}/{pool.token1.symbol}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {pool.dex}
            </p>
          </div>
        </div>

        <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
          {formatPercent(stats.apr)}
        </div>
      </div>

      {/* ================================================= STATS ================================================= */}
      <div className="mt-6 space-y-3">
        <InfoRow label="TVL" value={`$${formatCompact(stats.tvl)}`} />
        <InfoRow
          label="24H Volume"
          value={`$${formatCompact(stats.volume24h)}`}
        />
        <InfoRow
          label="Reserve"
          value={`${formatCompact(stats.reserve0)} / ${formatCompact(
            stats.reserve1
          )}`}
        />
        <InfoRow label="Type" value={pool.type ?? "Volatile"} />

        {/* Chain Display with Icon */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Chain
          </span>

          <div className="flex items-center gap-2">
            {chain && (
              <>
                <Image
                  src={chain.logo}
                  alt={chain.name}
                  width={18}
                  height={18}
                />

                <span className="font-semibold text-slate-900 dark:text-white">
                  {chain.symbol}
                </span>
              </>
            )}

            {!chain && (
              <span className="font-semibold text-slate-900 dark:text-white">
                #{pool.chainId}
              </span>
            )}
          </div>
        </div>

        <InfoRow label="Fee APR" value={`${stats.feeApr.toFixed(2)}%`} />
        <InfoRow label="LP Price" value={`$${stats.lpPrice.toFixed(2)}`} />
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-slate-500 dark:text-slate-400">24H Change</span>
        <span
          className={`font-semibold ${
            stats.priceChange >= 0 ? "text-green-500" : "text-red-500"
          }`}
        >
          {stats.priceChange >= 0 ? "+" : ""}
          {stats.priceChange.toFixed(2)}%
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-slate-500 dark:text-slate-400">24H Tx</span>
        <span className="font-semibold text-slate-900 dark:text-white">
          🟢 {stats.tx24h?.buys ?? 0} / 🔴 {stats.tx24h?.sells ?? 0}
        </span>
      </div>

      {/* ================================================= FOOTER ================================================= */}
      <div className="mt-auto flex gap-3 pt-6">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAddLiquidity?.();
          }}
          className="
            flex-1
            rounded-xl
            bg-blue-600
            py-3
            font-semibold
            text-white
            transition
            hover:bg-blue-700
            dark:bg-blue-500
            dark:hover:bg-blue-400
          "
        >
          Add
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemoveLiquidity?.();
          }}
          className="
            flex-1
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            py-3
            font-semibold
            text-slate-700
            transition
            hover:border-blue-500/40
            hover:bg-blue-50
            hover:text-blue-600
            dark:border-slate-800/60
            dark:bg-[#131823]
            dark:text-white
            dark:hover:border-blue-500/40
            dark:hover:bg-blue-500/15
            dark:hover:text-blue-400
          "
        >
          Remove
        </button>
      </div>
    </div>
  );
}

/* ============================================================
INFO ROW
============================================================ */

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-semibold text-slate-900 dark:text-white">
        {value}
      </span>
    </div>
  );
}

export default memo(PoolCard);