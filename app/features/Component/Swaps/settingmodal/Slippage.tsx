"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";
import { useSwapStore } from "@/app/store/swap-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

const OPTIONS = [0.1, 0.5, 1, 3];

export default function Slippage() {
  const { slippage, setSlippage } = useSwapStore();
  const [custom, setCustom] = useState("");

  function selectSlippage(value: number) {
    setCustom("");
    setSlippage(value);
  }

  function handleCustom(value: string) {
    setCustom(value);
    if (value === "") return;

    const number = Number(value);
    if (!Number.isNaN(number) && number > 0 && number <= 50) {
      setSlippage(number);
    }
  }

  return (
    <div className={`${orbitron.className} mt-4 rounded-2xl bg-white dark:bg-slate-800 p-4 border border-slate-200 dark:border-slate-700/50 transition-colors`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-slate-500 dark:text-slate-400 transition-colors">
          Slippage tolerance
        </span>

        <span className="text-sm font-semibold text-slate-900 dark:text-white transition-colors">
          {slippage.toFixed(2)}%
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {OPTIONS.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => selectSlippage(value)}
            className={`
              rounded-lg px-3 py-2 text-sm transition-colors
              ${
                slippage === value
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
              }
            `}
          >
            {value}%
          </button>
        ))}

        <input
          type="number"
          value={custom}
          onChange={(e) => handleCustom(e.target.value)}
          placeholder="Custom"
          min="0.01"
          max="50"
          step="0.01"
          className="
            w-28 rounded-lg bg-slate-100 dark:bg-slate-700 
            px-3 py-2 text-sm outline-none 
            text-slate-900 dark:text-white
            border border-transparent focus:border-blue-500 transition-colors
          "
        />
      </div>

      {slippage > 5 && (
        <p className="mt-3 text-xs text-yellow-600 dark:text-yellow-400 transition-colors">
          High slippage may cause unfavorable execution.
        </p>
      )}

      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 transition-colors">
        Recommended: 0.5% - 3%
      </p>
    </div>
  );
}