"use client";

import {
  CircleMinus,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";
import { useLiquidityStore } from "../stores/liquidity-store";

export default function ConfirmRemove() {
  const { selectedPool } =
    usePoolStore();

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
      className="
        rounded-3xl
        border
        border-white/10
        bg-slate-900/60
        p-6
      "
    >
      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <CircleMinus
          size={22}
          className="text-red-400"
        />

        <h3 className="text-lg font-semibold text-white">
          Confirm Remove
        </h3>

      </div>

      {/* Burn LP */}

      <SummaryRow
        label="Burn LP"
        value={lpAmount}
      />

      <div className="my-6 border-t border-white/10" />

      {/* Receive */}

      <SummaryRow
        label={selectedPool.token0.symbol}
        value={receiveToken0}
      />

      <SummaryRow
        label={selectedPool.token1.symbol}
        value={receiveToken1}
      />

      <div className="my-6 border-t border-white/10" />

      {/* Details */}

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

      {/* Warning */}

      <div
        className="
          mt-6
          rounded-2xl
          border
          border-red-500/20
          bg-red-500/10
          p-4
        "
      >
        <div className="flex gap-3">

          <AlertTriangle
            size={18}
            className="mt-0.5 text-red-400"
          />

          <p className="text-xs leading-6 text-slate-300">
            Removing liquidity permanently burns
            your LP tokens. You will receive the
            underlying assets together with any
            accumulated trading fees. Please
            verify the minimum received amounts
            before confirming.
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
          text-sm
          text-red-400
        "
      >
        <span>
          Ready to Remove
        </span>

        <ArrowRight size={15} />

      </div>

    </div>
  );
}

interface SummaryRowProps {
  label: string;
  value: string;
}

function SummaryRow({
  label,
  value,
}: SummaryRowProps) {
  return (
    <div className="flex items-center justify-between">

      <span className="text-sm text-slate-400">
        {label}
      </span>

      <span className="font-semibold text-white">
        {value}
      </span>

    </div>
  );
}