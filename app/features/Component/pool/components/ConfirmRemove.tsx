"use client";

import { Orbitron } from "next/font/google";
import {
  CircleMinus,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";
import { useLiquidityStore } from "../stores/liquidity-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function ConfirmRemove() {
  const { selectedPool } = usePoolStore();

  const {
    lpAmount,
    receiveToken0,
    receiveToken1,
    minimumToken0,
    minimumToken1,
    poolShare,
    networkFee,
    slippage,
    priceImpact,
  } = useLiquidityStore();

  if (!selectedPool) {
    return null;
  }

  return (
    <div
      className={`${orbitron.className}
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        transition-colors
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
      `}
    >
      {/* Header */}

      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
          <CircleMinus size={20} />
        </div>

        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Confirm Remove
        </h3>
      </div>

      {/* Burn LP */}

      <div className="space-y-3">
        <SummaryRow
          label="Burn LP"
          value={lpAmount}
          highlight
        />
      </div>

      <div className="my-5 border-t border-slate-200 dark:border-slate-800/60" />

      {/* Receive */}

      <div className="space-y-3">
        <SummaryRow
          label={selectedPool.token0.symbol}
          value={receiveToken0}
        />

        <SummaryRow
          label={selectedPool.token1.symbol}
          value={receiveToken1}
        />
      </div>

      <div className="my-5 border-t border-slate-200 dark:border-slate-800/60" />

      {/* Details */}

      <div className="space-y-3">
        <SummaryRow
          label={`Minimum ${selectedPool.token0.symbol}`}
          value={minimumToken0}
        />

        <SummaryRow
          label={`Minimum ${selectedPool.token1.symbol}`}
          value={minimumToken1}
        />

        <SummaryRow
          label="Pool Share"
          value={poolShare}
        />

        <SummaryRow
          label="Network Fee"
          value={networkFee}
        />

        <SummaryRow
          label="Slippage"
          value={`${slippage}%`}
        />

        <SummaryRow
          label="Price Impact"
          value={priceImpact}
        />
      </div>

      {/* Warning */}

      <div
        className="
          mt-6
          rounded-2xl
          border
          border-red-500/20
          bg-red-50
          p-4
          dark:bg-red-500/10
        "
      >
        <div className="flex gap-3">
          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
          />

          <p className="text-xs leading-6 text-slate-600 dark:text-slate-300">
            Removing liquidity permanently burns your LP tokens. You will
            receive the underlying assets together with any accumulated trading
            fees. Please verify the minimum received amounts before confirming.
          </p>
        </div>
      </div>

      {/* Footer */}

      <div
        className="
          mt-6
          flex
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-blue-50
          py-2.5
          text-sm
          font-medium
          text-blue-600
          dark:bg-blue-500/15
          dark:text-blue-400
        "
      >
        <span>Ready to Remove</span>

        <ArrowRight size={15} />
      </div>
    </div>
  );
}

interface SummaryRowProps {
  label: string;
  value: string;
  highlight?: boolean;
}

function SummaryRow({
  label,
  value,
  highlight = false,
}: SummaryRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-slate-500 dark:text-slate-400">
        {label}
      </span>

      <span
        className={`font-semibold ${
          highlight
            ? "text-blue-600 dark:text-blue-400"
            : "text-slate-900 dark:text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}