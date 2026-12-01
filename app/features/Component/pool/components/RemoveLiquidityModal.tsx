"use client";

import { useMemo, useState, useEffect } from "react";
import { Orbitron } from "next/font/google";
import { X } from "lucide-react";

import { Button } from "@/app/features/Component/Swaps/ui/button";

import type {
  Pool,
  UserPosition,
} from "../types/pool";

const orbitron = Orbitron({
  subsets: ["latin"],
});

/* ==========================================================
   INTERFACES
========================================================== */
export interface RemoveLiquidityResult {
  percent: number;
  lpAmount: string;
}

interface RemoveLiquidityModalProps {
  isOpen: boolean;
  onClose: () => void;
  pool: Pool;
  position: UserPosition;
  onPercentChange?: (percent: number) => void;
  onRemove?: (data: RemoveLiquidityResult) => Promise<void> | void;
  loading?: boolean;
}

/* ==========================================================
   COMPONENT
========================================================== */
export default function RemoveLiquidityModal({
  isOpen,
  onClose,
  pool,
  position,
  onPercentChange,
  onRemove,
  loading = false,
}: RemoveLiquidityModalProps) {
  const [percent, setPercent] = useState(50);

  // 5. Reset ketika modal ditutup
  useEffect(() => {
    if (!isOpen) {
      setPercent(50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const token0Amount = Number(position.token0Amount || 0);
  const token1Amount = Number(position.token1Amount || 0);
  const lpBalance = Number(position.lpBalance || 0);

  const withdraw = useMemo(() => {
    const ratio = percent / 100;

    return {
      token0: (token0Amount * ratio).toFixed(6),
      token1: (token1Amount * ratio).toFixed(6),
      lp: (lpBalance * ratio).toFixed(6),
    };
  }, [
    percent,
    token0Amount,
    token1Amount,
    lpBalance,
  ]);

  async function handleRemove() {
    if (!onRemove) return;

    // 2. Kirim object berisi percent dan lpAmount
    await onRemove({
      percent,
      lpAmount: withdraw.lp,
    });
  }

  // Helper untuk update state dan trigger callback parent
  function handlePercentChange(value: number) {
    setPercent(value);
    onPercentChange?.(value);
  }

  return (
    <div className={`${orbitron.className} fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm dark:bg-black/60`}>
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl transition-colors duration-300 dark:border-slate-800/60 dark:bg-[#0b0e14]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800/60">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Remove Liquidity
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading} // 3. Disable close button saat loading
            className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-400 dark:hover:bg-[#131823] dark:hover:text-white"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5">
          {/* Slider */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Remove Amount
              </span>

              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {percent}%
              </span>
            </div>

            <input
              type="range"
              min={0} // 4. Mulai dari 0
              max={100}
              value={percent}
              disabled={loading}
              onChange={(e) => handlePercentChange(Number(e.target.value))} // 1. Trigger callback
              className="h-2 w-full cursor-pointer accent-blue-600 disabled:cursor-not-allowed disabled:opacity-50 dark:accent-blue-400"
            />

            <div className="mt-4 grid grid-cols-4 gap-2">
              {[25, 50, 75, 100].map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant="outline"
                  disabled={loading}
                  onClick={() => handlePercentChange(value)} // 1. Trigger callback
                  className={
                    percent === value
                      ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700 hover:text-white dark:border-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500/40 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-800/60 dark:bg-[#131823] dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/15 dark:hover:text-blue-400"
                  }
                >
                  {value}%
                </Button>
              ))}
            </div>
          </div>

          {/* LP */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                LP Tokens Burned
              </span>

              <span className="font-semibold text-slate-900 dark:text-white">
                {withdraw.lp}
              </span>
            </div>
          </div>

          {/* Receive */}
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823]">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You will receive
            </p>

            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-900 dark:text-white">
                {withdraw.token0}
              </span>

              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                {pool.token0.symbol}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-900 dark:text-white">
                {withdraw.token1}
              </span>

              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                {pool.token1.symbol}
              </span>
            </div>
          </div>

          {/* Button */}
          <Button
            type="button"
            disabled={loading || lpBalance <= 0 || percent <= 0} // 6. Disable jika percent <= 0
            onClick={handleRemove}
            className="h-12 w-full bg-blue-600 text-base font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50 dark:bg-blue-500 dark:hover:bg-blue-400"
          >
            {loading ? "Removing..." : "Remove Liquidity"}
          </Button>
        </div>
      </div>
    </div>
  );
}