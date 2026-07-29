"use client";

import { useCallback, useMemo } from "react";
import Image from "next/image";
import { AlertCircle, Wallet } from "lucide-react";
import { formatUnits } from "viem";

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
      className={`
        rounded-2xl
        border
        p-5
        transition-all
        focus-within:border-cyan-400
        focus-within:ring-2
        focus-within:ring-cyan-400/20

        ${
          isInsufficient
            ? "border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-950/20"
            : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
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
            className="rounded-full border"
          />

          <div>

            <p className="font-semibold text-slate-900 dark:text-white">
              {symbol}
            </p>

            <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">

              <Wallet size={13} />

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
                px-3
                py-1
                text-xs
                transition
                hover:border-cyan-400
                hover:text-cyan-500
                disabled:opacity-50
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
              bg-cyan-500
              px-3
              py-1
              text-xs
              font-semibold
              text-white
              transition
              hover:bg-cyan-400
              disabled:opacity-50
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