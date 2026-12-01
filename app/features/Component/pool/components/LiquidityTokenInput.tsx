"use client";

import Image from "next/image";
import { Orbitron } from "next/font/google";
import { Button } from "@/app/features/Component/Swaps/ui/button";

const orbitron = Orbitron({
  subsets: ["latin"],
});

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
      className={`${orbitron.className}
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition-colors
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
        dark:shadow-none
      `}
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
            text-slate-900
            outline-none
            placeholder:text-slate-400
            dark:text-white
            dark:placeholder:text-slate-500
          "
        />

        <Button
          type="button"
          variant="outline"
          onClick={onSelectToken}
          className="
            h-12
            shrink-0
            rounded-xl
            border-slate-200
            bg-slate-50
            px-4
            text-slate-900
            transition-colors
            hover:border-blue-500/40
            hover:bg-blue-50
            hover:text-blue-600
            dark:border-slate-800/60
            dark:bg-[#131823]
            dark:text-white
            dark:hover:border-blue-500/40
            dark:hover:bg-blue-500/15
            dark:hover:text-blue-400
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

              <span className="font-semibold">{token.symbol}</span>
            </div>
          ) : (
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              Select
            </span>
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
          className="
            rounded-lg
            bg-blue-50
            px-3
            text-xs
            font-semibold
            text-blue-600
            transition-colors
            hover:bg-blue-100
            dark:bg-blue-500/15
            dark:text-blue-400
            dark:hover:bg-blue-500/25
          "
        >
          MAX
        </Button>
      </div>
    </div>
  );
}