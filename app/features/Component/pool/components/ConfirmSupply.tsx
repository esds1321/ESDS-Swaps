"use client";

import {
  CircleCheck,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";
import { useLiquidityStore } from "../stores/liquidity-store";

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
      className="
        rounded-3xl
        border
        border-white/10
        bg-slate-900/60
        p-6
      "
    >
      <div className="mb-6 flex items-center gap-3">

        <CircleCheck
          className="text-cyan-400"
          size={22}
        />

        <h3 className="text-lg font-semibold text-white">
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

      <div className="my-6 border-t border-white/10" />

      {/* Receive */}

      <SummaryRow
        label="Receive LP"
        value={expectedLP}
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

      <div
        className="
          mt-6
          rounded-2xl
          border
          border-amber-500/20
          bg-amber-500/10
          p-4
        "
      >
        <div className="flex gap-3">

          <AlertTriangle
            size={18}
            className="mt-0.5 text-amber-400"
          />

          <p className="text-xs leading-6 text-slate-300">
            By supplying liquidity, you accept
            impermanent loss risk. LP tokens can
            later be redeemed to withdraw your
            assets together with earned trading
            fees.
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
          text-sm
          text-cyan-400
        "
      >
        <span>
          Ready to Supply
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