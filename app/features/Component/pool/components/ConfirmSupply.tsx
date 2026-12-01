"use client";

import { Orbitron } from "next/font/google";
import {
  CircleCheck,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";
import { useLiquidityStore } from "../stores/liquidity-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function ConfirmSupply() {
  const { selectedPool } = usePoolStore();

  const {
    amount0,
    amount1,
    expectedLP,
    minimumLP,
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
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
          <CircleCheck size={20} />
        </div>

        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Confirm Supply
        </h3>
      </div>

      {/* Deposit */}

      <div className="space-y-4">
        <SummaryRow
          label={selectedPool.token0.symbol}
          value={amount0 || "0"}
        />

        <SummaryRow
          label={selectedPool.token1.symbol}
          value={amount1 || "0"}
        />
      </div>

      <div className="my-6 border-t border-slate-200 dark:border-slate-800/60" />

      {/* Receive */}

      <div className="space-y-3">
        <SummaryRow
          label="Receive LP"
          value={expectedLP}
          highlight
        />

        <SummaryRow
          label="Minimum LP"
          value={minimumLP}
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

      <div
        className="
          mt-6
          rounded-2xl
          border
          border-amber-500/20
          bg-amber-50
          p-4
          dark:bg-amber-500/10
        "
      >
        <div className="flex gap-3">
          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
          />

          <p className="text-xs leading-6 text-slate-600 dark:text-slate-300">
            By supplying liquidity, you accept impermanent loss risk. LP tokens
            can later be redeemed to withdraw your assets together with earned
            trading fees.
          </p>
        </div>
      </div>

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
        <span>Ready to Supply</span>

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