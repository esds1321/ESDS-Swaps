"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Info,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export type PredictionOutcome = "YES" | "NO";

export type PredictionOrder = {
  outcome: PredictionOutcome;
  amount: number;
  estimatedShares: number;
  estimatedPayout: number;
};

type PredictionOrderPanelProps = {
  yesProbability: number;
  marketStatus?: "Active" | "Upcoming" | "Resolved";
  ticker?: string;
  onSimulate?: (order: PredictionOrder) => void;
};

const QUICK_AMOUNTS = [10, 25, 50, 100];

const MIN_AMOUNT = 1;
const MAX_AMOUNT = 10000;

function clampProbability(value: number) {
  if (!Number.isFinite(value)) return 50;

  return Math.min(100, Math.max(0, value));
}

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function PredictionOrderPanel({
  yesProbability,
  marketStatus = "Active",
  ticker = "MARKET",
  onSimulate,
}: PredictionOrderPanelProps) {
  const [outcome, setOutcome] = useState<PredictionOutcome>("YES");
  const [amount, setAmount] = useState("10");
  const [submitted, setSubmitted] = useState(false);

  const validProbability = clampProbability(yesProbability);
  const noProbability = 100 - validProbability;

  const selectedProbability =
    outcome === "YES" ? validProbability : noProbability;

  const amountNumber = Number(amount);

  const isValidAmount =
    amount.trim() !== "" &&
    Number.isFinite(amountNumber) &&
    amountNumber >= MIN_AMOUNT &&
    amountNumber <= MAX_AMOUNT;

  const isActive = marketStatus === "Active";

  const orderCalculation = useMemo(() => {
    if (
      !isValidAmount ||
      selectedProbability <= 0 ||
      selectedProbability > 100
    ) {
      return {
        shares: 0,
        payout: 0,
        profit: 0,
        returnPercentage: 0,
      };
    }

    // Illustrative binary-market calculation:
    // 1 share pays $1 if the selected outcome wins.
    // Entry price is the displayed probability in cents.
    const entryPrice = selectedProbability / 100;

    const shares = amountNumber / entryPrice;
    const payout = shares;
    const profit = payout - amountNumber;

    const returnPercentage =
      amountNumber > 0
        ? (profit / amountNumber) * 100
        : 0;

    return {
      shares,
      payout,
      profit,
      returnPercentage,
    };
  }, [amountNumber, isValidAmount, selectedProbability]);

  const hasValidOrder =
    isActive &&
    isValidAmount &&
    selectedProbability > 0 &&
    Number.isFinite(orderCalculation.shares);

  function selectOutcome(value: PredictionOutcome) {
    setOutcome(value);
    setSubmitted(false);
  }

  function updateAmount(value: string) {
    setAmount(value);
    setSubmitted(false);
  }

  function handleSimulate() {
    if (!hasValidOrder) return;

    const order: PredictionOrder = {
      outcome,
      amount: amountNumber,
      estimatedShares: orderCalculation.shares,
      estimatedPayout: orderCalculation.payout,
    };

    try {
      onSimulate?.(order);
      setSubmitted(true);
    } catch (error) {
      console.error("Prediction simulation failed:", error);
      setSubmitted(false);
    }
  }

  return (
    <aside className={`${orbitron.className} overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1220]`}>
      {/* HEADER */}
      <div className="border-b border-slate-200 p-5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">
              Order Panel
            </h2>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {ticker} prediction market
            </p>
          </div>

          <span className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
            DEMO MODE
          </span>
        </div>
      </div>

      <div className="space-y-5 p-5">
        {/* MARKET STATUS */}
        {!isActive && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-600 dark:text-amber-400">
            <Info size={16} className="mt-0.5 shrink-0" />

            <p>
              This market is {marketStatus.toLowerCase()}.
              New positions are disabled.
            </p>
          </div>
        )}

        {/* OUTCOME SELECTOR */}
        <div>
          <label className="mb-3 block text-sm font-semibold">
            Select outcome
          </label>

          <div className="grid grid-cols-2 gap-3">
            <OutcomeButton
              label="YES"
              probability={validProbability}
              selected={outcome === "YES"}
              positive
              disabled={!isActive}
              onClick={() => selectOutcome("YES")}
            />

            <OutcomeButton
              label="NO"
              probability={noProbability}
              selected={outcome === "NO"}
              positive={false}
              disabled={!isActive}
              onClick={() => selectOutcome("NO")}
            />
          </div>
        </div>

        {/* AMOUNT INPUT */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="prediction-demo-amount"
              className="text-sm font-semibold"
            >
              Demo amount
            </label>

            <span className="text-xs text-slate-400">
              USD
            </span>
          </div>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">
              $
            </span>

            <input
              id="prediction-demo-amount"
              type="number"
              inputMode="decimal"
              min={MIN_AMOUNT}
              max={MAX_AMOUNT}
              step="0.01"
              value={amount}
              disabled={!isActive}
              onChange={(event) => updateAmount(event.target.value)}
              placeholder="Enter amount"
              className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-xl font-bold outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-[#080d18] disabled:opacity-50"
            />
          </div>

          {amount !== "" && !isValidAmount && (
            <p className="mt-2 text-xs text-red-500">
              Enter an amount between $1 and $10,000.
            </p>
          )}

          {/* QUICK AMOUNTS */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {QUICK_AMOUNTS.map((value) => (
              <button
                key={value}
                type="button"
                disabled={!isActive}
                onClick={() => updateAmount(String(value))}
                className={`rounded-lg border py-2 text-xs font-bold transition disabled:opacity-50 ${
                  amount === String(value)
                    ? "border-blue-500 bg-blue-500/10 text-blue-500"
                    : "border-slate-200 text-slate-500 hover:border-blue-500 hover:text-blue-500 dark:border-slate-700"
                }`}
              >
                ${value}
              </button>
            ))}
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#080d18]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold">
              Order summary
            </h3>

            <span
              className={`rounded-md px-2 py-1 text-[10px] font-bold ${
                outcome === "YES"
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-red-500/10 text-red-500"
              }`}
            >
              {outcome}
            </span>
          </div>

          <div className="space-y-3">
            <SummaryRow
              label="Demo amount"
              value={
                isValidAmount
                  ? formatUsd(amountNumber)
                  : "—"
              }
            />

            <SummaryRow
              label="Entry price"
              value={
                selectedProbability > 0
                  ? `${selectedProbability.toFixed(1)}¢`
                  : "Unavailable"
              }
            />

            <SummaryRow
              label="Estimated shares"
              value={
                orderCalculation.shares > 0
                  ? orderCalculation.shares.toFixed(4)
                  : "—"
              }
            />

            <SummaryRow
              label="Potential payout if correct"
              value={
                orderCalculation.payout > 0
                  ? formatUsd(orderCalculation.payout)
                  : "—"
              }
              highlight
            />

            <div className="border-t border-slate-200 pt-3 dark:border-slate-700">
              <SummaryRow
                label="Potential profit if correct"
                value={
                  orderCalculation.shares > 0
                    ? formatUsd(orderCalculation.profit)
                    : "—"
                }
                highlight
              />

              <div className="mt-2 flex justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">
                  Potential return
                </span>

                <span className="font-bold text-emerald-500">
                  {orderCalculation.shares > 0
                    ? `${orderCalculation.returnPercentage.toFixed(2)}%`
                    : "—"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SIMULATION BUTTON */}
        <button
          type="button"
          onClick={handleSimulate}
          disabled={!hasValidOrder}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-4 text-sm font-bold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Wallet size={17} />
          Simulate {outcome} position
        </button>

        {/* SUCCESS MESSAGE */}
        {submitted && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4"
          >
            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-emerald-500"
            />

            <div>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                Simulation successful
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                Your {outcome} demo position for{" "}
                {formatUsd(amountNumber)} has been simulated.
                No funds were transferred and this position
                has not been saved to your portfolio.
              </p>
            </div>
          </div>
        )}

        {/* DISCLAIMER */}
        <div className="flex items-start gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <ShieldCheck
            size={15}
            className="mt-0.5 shrink-0 text-blue-500"
          />

          <p className="text-[11px] leading-5 text-slate-400">
            Simulation only. Estimates assume a binary contract
            with a $1 payout per winning share. Actual market
            pricing may include fees, spread, slippage, and
            liquidity constraints. No wallet connection, deposit,
            USDC transfer, or blockchain transaction is performed.
          </p>
        </div>
      </div>
    </aside>
  );
}

/* OUTCOME BUTTON */

function OutcomeButton({
  label,
  probability,
  selected,
  positive,
  disabled,
  onClick,
}: {
  label: PredictionOutcome;
  probability: number;
  selected: boolean;
  positive: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  const color = positive ? "emerald" : "red";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${
        selected
          ? positive
            ? "border-emerald-500 bg-emerald-500/10"
            : "border-red-500 bg-red-500/10"
          : "border-slate-200 hover:border-slate-400 dark:border-slate-700"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className={`text-sm font-bold text-${color}-500`}>
          {label}
        </span>

        {positive ? (
          <ArrowUpRight size={17} className="text-emerald-500" />
        ) : (
          <ArrowDownRight size={17} className="text-red-500" />
        )}
      </div>

      <p className="mt-2 text-2xl font-black">
        {probability.toFixed(1)}¢
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        {probability.toFixed(1)}% probability
      </p>
    </button>
  );
}

/* SUMMARY ROW */

function SummaryRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-xs">
      <span className="text-slate-500 dark:text-slate-400">
        {label}
      </span>

      <span
        className={`text-right font-bold ${
          highlight
            ? "text-emerald-500"
            : "text-slate-800 dark:text-slate-200"
        }`}
      >
        {value}
      </span>
    </div>
  );
}