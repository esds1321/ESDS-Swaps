"use client";

import { Orbitron } from "next/font/google";
import { TokenInfo } from "@/app/types/token";
import { isNativeToken } from "@/app/utills/token";
import { Input } from "@/app/features/Component/Swaps/ui/input";
import AmountPercent from "./AmountPercent";
import { formatUsd, formatTokenAmount } from "@/app/utills/format";
import { X } from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface AmountInputProps {
  value: string;
  balance?: string;
  token?: TokenInfo;
  usdValue?: number;
  onChange: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
}

export default function AmountInput({
  value,
  balance = "0",
  token,
  usdValue,
  onChange,
  disabled = false,
  readOnly = false,
}: AmountInputProps) {
  function handleChange(input: string) {
    if (disabled || readOnly) return;

    let clean = input.replace(/[^0-9.]/g, "");
    const parts = clean.split(".");

    if (parts.length > 2) return;

    if (
      parts[0].length > 1 &&
      parts[0].startsWith("0") &&
      !parts[0].startsWith("0.")
    ) {
      parts[0] = String(Number(parts[0]));
    }

    clean = parts.join(".");
    onChange(clean);
  }

  function handleMaxClick() {
    if (!disabled && !readOnly) {
      onChange(balance);
    }
  }

  function handleClear() {
    if (!disabled && !readOnly) {
      onChange("");
    }
  }

  return (
    <div className={`${orbitron.className} w-full flex flex-col gap-2`}>
      
      {/* HEADER: Label & Balance */}
      <div className="flex items-center justify-between px-0.5">
        <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Amount
        </span>

        <button
          type="button"
          onClick={handleMaxClick}
          disabled={disabled || readOnly}
          className="
            group
            flex
            items-center
            gap-1.5
            rounded-md
            bg-slate-100 dark:bg-[#131823]
            border
            border-slate-200 dark:border-slate-800/60
            px-2
            py-0.5
            transition-all
            hover:bg-slate-200 dark:hover:bg-[#1a2130]
            hover:border-slate-300 dark:hover:border-slate-700
            disabled:opacity-70
            disabled:cursor-not-allowed
          "
        >
          <span className="text-[10px] text-slate-500 dark:text-slate-400">
            Balance:
          </span>
          <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200 truncate max-w-[120px] md:max-w-[150px]">
            {formatTokenAmount(balance, 4)} {token?.symbol}
          </span>
        </button>
      </div>

      {/* PERCENT BUTTONS (25%, 50%, 75%, MAX) */}
      {!disabled && !readOnly && (
        <div>
          <AmountPercent
            balance={balance}
            isNative={isNativeToken(token)}
            onSelect={onChange}
          />
        </div>
      )}

      {/* INPUT AREA (Kotak khusus untuk input & USD) */}
      <div
        className={`
          relative w-full rounded-xl border transition-all duration-200
          border-slate-200 dark:border-slate-800/60 
          bg-white dark:bg-black/20 
          p-3
          ${
            !readOnly 
              ? 'focus-within:border-blue-500/40 focus-within:bg-slate-50/50 dark:focus-within:bg-black/40' 
              : ''
          }
        `}
      >
        <div className="flex items-center justify-between gap-2 w-full">
          <Input
            type="text"
            inputMode="decimal"
            placeholder="0.0"
            disabled={disabled}
            readOnly={readOnly}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            className="
              w-full
              h-auto
              border-0
              bg-transparent
              px-0
              py-0
              text-2xl md:text-3xl
              font-semibold
              tracking-tight
              text-slate-900 dark:text-slate-100
              shadow-none
              placeholder:text-slate-300 dark:placeholder:text-slate-600
              focus-visible:ring-0
              overflow-hidden
              text-ellipsis
              whitespace-nowrap
              transition-colors
            "
          />

          {!disabled && !readOnly && value.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="
                flex h-6 w-6
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-slate-100 dark:bg-slate-800
                text-slate-400 dark:text-slate-500
                hover:bg-slate-200 dark:hover:bg-slate-700
                hover:text-slate-700 dark:hover:text-slate-200
                transition-all
              "
              title="Clear amount"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* USD VALUE */}
        <div className="mt-1 flex items-center">
          <p className="truncate text-xs font-medium text-slate-400 dark:text-slate-500">
            {Number(value) > 0 ? `≈ ${formatUsd(usdValue)}` : "$0.00"}
          </p>
        </div>
      </div>

    </div>
  );
}