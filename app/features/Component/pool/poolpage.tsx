"use client";

import { useCallback, useState } from "react";
import { Orbitron } from "next/font/google";
import { Droplets, Plus } from "lucide-react";
import { useAccount, usePublicClient } from "wagmi";

import Navbar from "@/app/features/Component/layout/Navbar";

import PoolStats from "./components/PoolStats";
import PoolSearch from "./components/PoolSearch";
import PoolFilter from "./components/PoolFilter";
import PoolGrid from "./components/PoolGrid";
import PoolPosition from "./components/PoolPosition";
import AddLiquidityModal from "./components/AddLiquidityModal";
import PoolSelectorModal from "./components/PoolSelectorModal";
import PoolDetail from "./components/PoolDetail";
import RemoveLiquidityModal from "./components/RemoveLiquidityModal";

import { usePoolStore } from "./stores/pool-store";
import { useLoadPools } from "./hooks/useLoadPools";
import { useRemoveExecution } from "./hooks/useRemoveExecution";
import { getDexName, getFactoryAddress, getRouterAddress } from "./config/router-config";
import { Address } from "viem";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function PoolPage() {
  const publicClient = usePublicClient();
  const { chain } = useAccount();

  const { position, selectedPool } = usePoolStore();

  /* ==========================================================
      MODALS
  ========================================================== */
  const [showPoolSelector, setShowPoolSelector] = useState(false);
  const [showAddLiquidity, setShowAddLiquidity] = useState(false);
  const [showRemoveLiquidity, setShowRemoveLiquidity] = useState(false);

  /* ==========================================================
      CHAIN & CONFIG
  ========================================================== */
  const chainId = chain?.id ?? publicClient?.chain?.id;

  const factoryAddress = getFactoryAddress(chainId);
  const routerAddress = getRouterAddress(chainId);

  const dex = getDexName(chainId) ?? "ESDS Swap";

  /* ==========================================================
      HOOKS
  ========================================================== */
  useLoadPools({
    enabled: !!publicClient,
    refreshInterval: 30000,
  });

  const {
    executeRemove,
    isLoading: removing,
  } = useRemoveExecution({
    routerAddress: routerAddress ?? undefined,
  });

  /* ==========================================================
      HANDLERS
  ========================================================== */
  const handleCreatePosition = useCallback(() => {
    setShowPoolSelector(true);
  }, []);

  const handlePoolSelected = useCallback(() => {
    setShowPoolSelector(false);
    setShowAddLiquidity(true);
  }, []);

  const handleAddLiquidity = useCallback(() => {
    setShowAddLiquidity(true);
  }, []);

  const handleRemoveLiquidity = useCallback(() => {
    setShowRemoveLiquidity(true);
  }, []);

  const handleCloseAdd = useCallback(() => {
    setShowAddLiquidity(false);
  }, []);

  const handleCloseSelector = useCallback(() => {
    setShowPoolSelector(false);
  }, []);

  const handleCloseRemove = useCallback(() => {
    setShowRemoveLiquidity(false);
  }, []);

  // Handler eksekusi dari RemoveLiquidityModal
  const handleExecuteRemove = useCallback(
    async ({
      percent,
      lpAmount,
    }: {
      percent: number;
      lpAmount: string;
    }) => {
      if (!selectedPool || !position) {
        return;
      }

      await executeRemove({
        tokenA: selectedPool.token0.address as Address,
        tokenB: selectedPool.token1.address as Address,

        isNativeA: selectedPool.token0.isNative,
        isNativeB: selectedPool.token1.isNative,

        lpAmount,
        lpDecimals: 18,

        amountAMinRaw: 0n,
        amountBMinRaw: 0n,
      });

      // Tutup modal setelah selesai trigger execute
      setShowRemoveLiquidity(false);
    },
    [executeRemove, selectedPool, position]
  );

  /* ==========================================================
      RENDER
  ========================================================== */
  return (
    <>
      <main className={`${orbitron.className} min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050816] dark:text-white`}>
        <Navbar />

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
          {/* ===================================================== */}
          {/* HERO */}
          {/* ===================================================== */}
          <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-colors duration-300 dark:border-slate-800/60 dark:bg-[#0b0e14] dark:shadow-none">
            <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  <Droplets size={16} />
                  Liquidity Management
                </div>

                <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Liquidity Pools
                </h1>

                <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
                  Supply liquidity, earn swap fees, and manage your LP positions
                  across multiple networks.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCreatePosition}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
              >
                <Plus size={18} />
                Create Position
              </button>
            </div>
          </section>

          {/* ===================================================== */}
          {/* STATS */}
          {/* ===================================================== */}
          <section className="mt-8">
            <PoolStats />
          </section>

          {/* ===================================================== */}
          {/* POSITION */}
          {/* ===================================================== */}
          <section className="mt-8">
            <PoolPosition
              onAddLiquidity={handleAddLiquidity}
              onRemoveLiquidity={position ? handleRemoveLiquidity : undefined}
            />
          </section>

          {/* ===================================================== */}
          {/* SEARCH & FILTER */}
          {/* ===================================================== */}
          <section className="mt-8 space-y-4">
            <PoolSearch />
            <PoolFilter />
          </section>

          {/* ===================================================== */}
          {/* GRID */}
          {/* ===================================================== */}
          <section className="mt-8">
            <PoolGrid
              onAddLiquidity={handleAddLiquidity}
              onRemoveLiquidity={handleRemoveLiquidity}
            />
          </section>

          {/* ===================================================== */}
          {/* POOL DETAIL */}
          {/* ===================================================== */}
          <section className="mt-8">
            <PoolDetail
              onAddLiquidity={handleAddLiquidity}
              onRemoveLiquidity={handleRemoveLiquidity}
            />
          </section>
        </div>
      </main>

      {/* ========================================================= */}
      {/* MODALS */}
      {/* ========================================================= */}
      <div className={orbitron.className}>
        <PoolSelectorModal
          open={showPoolSelector}
          onClose={handleCloseSelector}
          onSelect={handlePoolSelected}
        />

        <AddLiquidityModal
          open={showAddLiquidity && !!selectedPool}
          onClose={handleCloseAdd}
        />

        {selectedPool && position && (
          <RemoveLiquidityModal
            isOpen={showRemoveLiquidity}
            onClose={handleCloseRemove}
            pool={selectedPool}
            position={position}
            loading={removing}
            onRemove={handleExecuteRemove}
          />
        )}
      </div>
    </>
  );
}