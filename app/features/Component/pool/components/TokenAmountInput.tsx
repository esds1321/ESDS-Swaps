"use client";

import { useCallback, useMemo } from "react";
import { Orbitron } from "next/font/google";
import Image from "next/image";
import { AlertCircle, Wallet } from "lucide-react";
import { formatUnits } from "viem";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export interface TokenBalance {
  raw: bigint;
  formatted: string;
}

interface TokenAmountInputProps {
  symbol: string;
  logo?: string;
  amount: string;
  balance?: string | TokenBalance;
  decimals?: number;
  disabled?: boolean;
  onChange: (value: string) => void;
  onMax?: () => void;
}

export default function TokenAmountInput({
  symbol,
  logo,
  amount,
  balance,
  decimals = 18,
  disabled = false,
  onChange,
  onMax,
}: TokenAmountInputProps) {
  /* ---------------------------------------------------------- */
  /* BALANCE                                                    */
  /* ---------------------------------------------------------- */

  const balanceString = useMemo(() => {
    if (!balance) return "0";

    return typeof balance === "string"
      ? balance
      : balance.formatted;
  }, [balance]);

  const balanceNumber = useMemo(() => {
    const value = Number(balanceString);

    return Number.isFinite(value) ? value : 0;
  }, [balanceString]);

  const amountNumber = useMemo(() => {
    const value = Number(amount);

    return Number.isFinite(value) ? value : 0;
  }, [amount]);

  const isInsufficient = useMemo(() => {
    return amountNumber > balanceNumber;
  }, [amountNumber, balanceNumber]);

  /* ---------------------------------------------------------- */
  /* INPUT                                                      */
  /* ---------------------------------------------------------- */

  const handleChange = useCallback(
    (value: string) => {
      let next = value.replace(/,/g, ".");

      if (next === ".") {
        next = "0.";
      }

      if (
        next === "" ||
        /^[0-9]*\.?[0-9]*$/.test(next)
      ) {
        onChange(next);
      }
    },
    [onChange]
  );

  /* ---------------------------------------------------------- */
  /* PERCENT                                                    */
  /* ---------------------------------------------------------- */

  const handlePercent = useCallback(
    (percent: number) => {
      if (disabled) return;

      if (!balance || typeof balance === "string") {
        return;
      }

      if (percent === 100) {
        onMax?.();
        return;
      }

      if (balance.raw === 0n) {
        return;
      }

      const raw = (balance.raw * BigInt(percent)) / 100n;

      onChange(formatUnits(raw, decimals));
    },
    [disabled, balance, decimals, onChange, onMax]
  );

  /* ---------------------------------------------------------- */

  return (
    <div
      className={`${orbitron.className}
        rounded-2xl
        border
        p-5
        shadow-sm
        transition-all
        duration-300
        focus-within:border-blue-500
        focus-within:ring-2
        focus-within:ring-blue-500/20
        dark:focus-within:border-blue-400
        dark:shadow-none

        ${
          isInsufficient
            ? "border-red-300 bg-red-50 dark:border-red-700/70 dark:bg-red-950/20"
            : "border-slate-200 bg-white dark:border-slate-800/60 dark:bg-[#0b0e14]"
        }
      `}
    >
      {/* Header */}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={
              logo ??
              "/tokens/default.png"
            }
            alt={symbol}
            width={40}
            height={40}
            className="rounded-full border border-slate-200 bg-white dark:border-slate-800/60 dark:bg-[#131823]"
          />

          <div>
            <p className="font-semibold text-slate-900 dark:text-white">
              {symbol}
            </p>

            <div className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Wallet size={13} className="text-blue-600 dark:text-blue-400" />

              <span>
                Balance{" "}
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {balanceString}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {[25, 50, 75].map((percent) => (
            <button
              key={percent}
              type="button"
              disabled={
                disabled ||
                balanceNumber <= 0
              }
              onClick={() =>
                handlePercent(percent)
              }
              className="
                rounded-lg
                border
                border-slate-200
                bg-slate-50
                px-3
                py-1
                text-xs
                font-medium
                text-slate-700
                transition-colors
                hover:border-blue-500/40
                hover:bg-blue-50
                hover:text-blue-600
                disabled:opacity-50
                dark:border-slate-800/60
                dark:bg-[#131823]
                dark:text-slate-300
                dark:hover:border-blue-500/40
                dark:hover:bg-blue-500/15
                dark:hover:text-blue-400
              "
            >
              {percent}%
            </button>
          ))}

          <button
            type="button"
            disabled={
              disabled ||
              balanceNumber <= 0
            }
            onClick={() =>
              handlePercent(100)
            }
            className="
              rounded-lg
              bg-blue-600
              px-3
              py-1
              text-xs
              font-semibold
              text-white
              transition-colors
              hover:bg-blue-700
              disabled:opacity-50
              dark:bg-blue-500
              dark:hover:bg-blue-400
            "
          >
            MAX
          </button>
        </div>
      </div>

      {/* INPUT */}

      <div className="relative mt-5">
        <input
          type="text"
          inputMode="decimal"
          value={amount}
          disabled={disabled}
          placeholder="0.00"
          onChange={(e) =>
            handleChange(e.target.value)
          }
          className={`
            w-full
            bg-transparent
            text-4xl
            font-bold
            outline-none
            disabled:opacity-60

            ${
              isInsufficient
                ? "text-red-500 placeholder:text-red-300"
                : "text-slate-900 placeholder:text-slate-300 dark:text-white dark:placeholder:text-slate-600"
            }
          `}
        />

        {isInsufficient && (
          <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-1 text-xs text-red-500">
            <AlertCircle size={14} />

            <span className="hidden md:block">
              Insufficient Balance
            </span>
          </div>
        )}
      </div>
    </div>
  );
}