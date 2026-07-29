"use client";

import { useMemo, useState, useEffect } from "react";
import { X } from "lucide-react";

import { Button } from "@/app/features/Component/Swaps/ui/button";

import type {
  Pool,
  UserPosition,
} from "../types/pool";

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 p-5">
          <h2 className="text-xl font-semibold text-white">
            Remove Liquidity
          </h2>

          <button
            onClick={onClose}
            disabled={loading} // 3. Disable close button saat loading
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5">
          
          {/* Slider */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-slate-400">
                Remove Amount
              </span>

              <span className="font-semibold text-white">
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
              className="h-2 w-full cursor-pointer accent-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
                      ? "border-cyan-500 bg-cyan-600 text-white"
                      : ""
                  }
                >
                  {value}%
                </Button>
              ))}
            </div>
          </div>

          {/* LP */}
          <div className="rounded-xl border border-slate-800 bg-slate-800/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">
                LP Tokens Burned
              </span>

              <span className="font-semibold text-white">
                {withdraw.lp}
              </span>
            </div>
          </div>

          {/* Receive */}
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-800/60 p-4">
            <p className="text-sm text-slate-400">
              You will receive
            </p>

            <div className="flex items-center justify-between">
              <span className="font-medium text-white">
                {withdraw.token0}
              </span>

              <span className="text-slate-400">
                {pool.token0.symbol}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-medium text-white">
                {withdraw.token1}
              </span>

              <span className="text-slate-400">
                {pool.token1.symbol}
              </span>
            </div>
          </div>

          {/* Button */}
          <Button
            type="button"
            disabled={loading || lpBalance <= 0 || percent <= 0} // 6. Disable jika percent <= 0
            onClick={handleRemove}
            className="h-12 w-full bg-cyan-600 text-base font-semibold hover:bg-cyan-500 disabled:opacity-50"
          >
            {loading ? "Removing..." : "Remove Liquidity"}
          </Button>
        </div>
      </div>
    </div>
  );
}