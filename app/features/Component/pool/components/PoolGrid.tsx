"use client";

import { useMemo, useCallback } from "react";
import { Orbitron } from "next/font/google";
import type { Address } from "viem";

import PoolCard from "./PoolCard";
import EmptyPool from "./EmptyPool";

import { usePoolStore } from "../stores/pool-store";
import { usePoolRealtimeSync } from "../hooks/usePoolRealtimeSync";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface PoolGridProps {
  onAddLiquidity?: (poolId?: Address) => void;
  onRemoveLiquidity?: (poolId?: Address) => void;
}

export default function PoolGrid({
  onAddLiquidity,
  onRemoveLiquidity,
}: PoolGridProps) {
  /* ==========================================================
     REALTIME
  ========================================================== */

  usePoolRealtimeSync();

  /* ==========================================================
     STORE (SELECTOR TERPISAH)
  ========================================================== */

  const pools = usePoolStore((s) => s.pools);

  const filteredPools = usePoolStore(
    (s) => s.filteredPools,
  );

  const selectedPool = usePoolStore(
    (s) => s.selectedPool,
  );

  const loading = usePoolStore(
    (s) => s.loading,
  );

  const error = usePoolStore(
    (s) => s.error,
  );

  const setSelectedPool = usePoolStore(
    (s) => s.setSelectedPool,
  );

  /* ==========================================================
     DATA
  ========================================================== */

  const list = useMemo(
    () =>
      filteredPools.length
        ? filteredPools
        : pools,
    [filteredPools, pools],
  );

  /* ==========================================================
     HELPERS
  ========================================================== */

  const getPool = useCallback(
    (address: Address) =>
      list.find(
        (p) => p.poolAddress === address,
      ),
    [list],
  );

  /* ==========================================================
     HANDLERS
  ========================================================== */

  const handleSelect = useCallback(
    (address: Address) => {
      const pool = getPool(address);

      if (!pool) return;

      setSelectedPool(pool);
    },
    [getPool, setSelectedPool],
  );

  const handleAdd = useCallback(
    (address: Address) => {
      const pool = getPool(address);

      if (!pool) return;

      setSelectedPool(pool);

      onAddLiquidity?.(address);
    },
    [
      getPool,
      setSelectedPool,
      onAddLiquidity,
    ],
  );

  const handleRemove = useCallback(
    (address: Address) => {
      const pool = getPool(address);

      if (!pool) return;

      setSelectedPool(pool);

      onRemoveLiquidity?.(address);
    },
    [
      getPool,
      setSelectedPool,
      onRemoveLiquidity,
    ],
  );

  /* ==========================================================
     LOADING
  ========================================================== */

  if (loading) {
    return (
      <div className={`${orbitron.className} grid gap-5 md:grid-cols-2 xl:grid-cols-3`}>
        {Array.from({ length: 6 }).map(
          (_, index) => (
            <div
              key={index}
              className="
                h-72
                animate-pulse
                rounded-3xl
                border
                border-slate-200
                bg-blue-50/40
                transition-colors
                dark:border-slate-800/60
                dark:bg-[#0b0e14]
              "
            />
          ),
        )}
      </div>
    );
  }

  /* ==========================================================
     ERROR
  ========================================================== */

  if (error) {
    return (
      <div
        className={`${orbitron.className}
          rounded-3xl
          border
          border-red-500/20
          bg-red-50
          p-8
          text-center
          transition-colors
          dark:bg-red-500/10
        `}
      >
        <h3 className="text-lg font-semibold text-red-600 dark:text-red-400">
          Failed to load pools
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {error}
        </p>
      </div>
    );
  }

  /* ==========================================================
     EMPTY
  ========================================================== */

  if (list.length === 0) {
    return (
      <div className={orbitron.className}>
        <EmptyPool />
      </div>
    );
  }

  /* ==========================================================
     GRID
  ========================================================== */

  return (
    <div className={`${orbitron.className} grid gap-5 md:grid-cols-2 xl:grid-cols-3`}>
      {list.map((pool) => (
        <PoolCard
          key={pool.poolAddress}
          pool={pool}
          active={
            selectedPool?.poolAddress ===
            pool.poolAddress
          }
          onClick={() =>
            handleSelect(
              pool.poolAddress,
            )
          }
          onAddLiquidity={() =>
            handleAdd(
              pool.poolAddress,
            )
          }
          onRemoveLiquidity={() =>
            handleRemove(
              pool.poolAddress,
            )
          }
        />
      ))}
    </div>
  );
}