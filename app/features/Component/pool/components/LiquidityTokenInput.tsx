"use client";

import Image from "next/image";
import { Button } from "@/app/features/Component/Swaps/ui/button";

interface TokenInfo {
  symbol: string;
  name: string;
  logoURI?: string;
}

interface LiquidityTokenInputProps {
  title?: string;

  token?: TokenInfo;

  amount: string;

  balance?: string;

  usdValue?: number;

  loading?: boolean;

  disabled?: boolean;

  onAmountChange: (value: string) => void;

  onMax?: () => void;

  onSelectToken?: () => void;
}

export default function LiquidityTokenInput({
  title = "You Pay",
  token,
  amount,
  balance = "0",
  usdValue = 0,
  loading = false,
  disabled = false,
  onAmountChange,
  onMax,
  onSelectToken,
}: LiquidityTokenInputProps) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-5
        transition
        dark:border-white/10
        dark:bg-slate-900/60
      "
    >
      {/* ===================================== */}
      {/* HEADER */}
      {/* ===================================== */}

      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {title}
        </span>

        <span className="text-sm text-slate-500 dark:text-slate-400">
          Balance: {balance}
        </span>
      </div>

      {/* ===================================== */}
      {/* INPUT */}
      {/* ===================================== */}

      <div className="flex items-center justify-between gap-4">
        <input
          type="number"
          inputMode="decimal"
          placeholder="0.0"
          value={amount}
          disabled={disabled || loading}
          onChange={(e) =>
            onAmountChange(e.target.value)
          }
          className="
            w-full
            bg-transparent
            text-3xl
            font-bold
            outline-none
            placeholder:text-slate-400
            dark:text-white
          "
        />

        <Button
          type="button"
          variant="outline"
          onClick={onSelectToken}
          className="
            h-12
            rounded-xl
            px-4
          "
        >
          {token ? (
            <div className="flex items-center gap-2">
              <Image
                src={
                  token.logoURI ??
                  "/tokens/default.png"
                }
                alt={token.symbol}
                width={24}
                height={24}
                className="rounded-full"
              />

              <span>{token.symbol}</span>
            </div>
          ) : (
            "Select"
          )}
        </Button>
      </div>

      {/* ===================================== */}
      {/* FOOTER */}
      {/* ===================================== */}

      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm text-slate-500 dark:text-slate-400">
          ≈ $
          {usdValue.toLocaleString(undefined, {
            maximumFractionDigits: 2,
          })}
        </span>

        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={onMax}
          disabled={disabled}
        >
          MAX
        </Button>
      </div>
    </div>
  );
}