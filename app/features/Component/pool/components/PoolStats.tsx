"use client";

import { useMemo, type ReactNode } from "react";
import Image from "next/image";

import {
  Activity,
  Coins,
  DollarSign,
  Flame,
  TrendingUp,
  Network,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";
import { getChainLogo } from "../utils/chain";

interface StatItem {
  title: string;
  value?: string;
  content?: ReactNode;
  icon: React.ElementType;
}

function formatCompact(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function safeNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  return 0;
}

export default function PoolStats() {
  const pools = usePoolStore((state) =>
    state.filteredPools.length
      ? state.filteredPools
      : state.pools,
  );

  const realtimePools = usePoolStore(
    (state) => state.realtimePools,
  );

  const stats = useMemo<StatItem[]>(() => {
    let totalTVL = 0;
    let totalVolume = 0;
    let totalFees = 0;
    let bestAPR = 0;

    for (const pool of pools) {
      const realtime =
        realtimePools[
          pool.poolAddress.toLowerCase()
        ];

      const tvl = safeNumber(
        realtime?.tvlUsd ?? pool.tvl,
      );

      const volume = safeNumber(
        realtime?.volume24h ??
          pool.volume24h,
      );

      // DexScreener tidak menyediakan fee24h
      // hitung estimasi fee = volume x 0.3%
      const fee = realtime
        ? realtime.volume24h * 0.003
        : safeNumber(pool.fee24h);

      const apr = safeNumber(
        realtime?.totalApr ??
          pool.apr,
      );

      totalTVL += tvl;
      totalVolume += volume;
      totalFees += fee;

      if (apr > bestAPR) {
        bestAPR = apr;
      }
    }

    const chainIds = [
      ...new Set(pools.map((pool) => pool.chainId)),
    ];

    return [
      {
        title: "Total TVL",
        value: `$${formatCompact(totalTVL)}`,
        icon: DollarSign,
      },
      {
        title: "24H Volume",
        value: `$${formatCompact(totalVolume)}`,
        icon: Activity,
      },
      {
        title: "24H Fees",
        value: `$${formatCompact(totalFees)}`,
        icon: Coins,
      },
      {
        title: "Pools",
        value: pools.length.toString(),
        icon: Flame,
      },
      {
        title: "Best APR",
        value: `${bestAPR.toFixed(2)}%`,
        icon: TrendingUp,
      },
      {
        title: "Chains",
        icon: Network,
content: (
  <div className="flex items-center gap-2">
    {chainIds.slice(0, 4).map((id) => (
      <div
        key={id}
        className="
          flex
          h-8
          w-8
          items-center
          justify-center
          rounded-full
          border
          border-slate-200
          bg-white
          dark:border-slate-700
          dark:bg-slate-800
        "
      >
        <Image
          src={getChainLogo(id)}
          alt={`Chain ${id}`}
          width={22}
          height={22}
          className="object-contain"
        />
      </div>
    ))}

    {chainIds.length > 4 && (
      <div
        className="
          flex
          h-8
          min-w-8
          items-center
          justify-center
          rounded-full
          border
          border-slate-200
          bg-slate-100
          px-2
          text-xs
          font-semibold
          text-slate-600
          dark:border-slate-700
          dark:bg-slate-800
          dark:text-slate-300
        "
      >
        +{chainIds.length - 4}
      </div>
    )}
  </div>
),
      },
    ];
  }, [pools, realtimePools]);

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {stats.map((item) => (
        <StatCard
          key={item.title}
          {...item}
        />
      ))}
    </section>
  );
}

interface CardProps {
  title: string;
  value?: string;
  content?: ReactNode;
  icon: React.ElementType;
}

function StatCard({
  title,
  value,
  content,
  icon: Icon,
}: CardProps) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-4
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400
        hover:shadow-lg
        dark:border-white/10
        dark:bg-slate-900/60
      "
    >
      <div
        className="
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
          bg-gradient-to-br
          from-cyan-500/10
          via-transparent
          to-blue-500/10
        "
      />

      <div className="relative flex items-center justify-between">
        <div className="min-w-0">
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <div className="mt-2">
            {content ? (
              content
            ) : (
              <h2 className="truncate text-xl font-bold text-slate-900 dark:text-white md:text-3xl">
                {value}
              </h2>
            )}
          </div>
        </div>

        <div
          className="
            ml-3
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-2xl
            bg-cyan-100
            text-cyan-600
            dark:bg-cyan-500/10
            dark:text-cyan-400
          "
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}