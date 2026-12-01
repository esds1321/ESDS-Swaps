"use client";

import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface AmountPercentProps {
  balance: string;
  isNative?: boolean;
  onSelect: (amount: string) => void;
}

const PERCENTS = [25, 50, 75];

export default function AmountPercent({
  balance,
  isNative = false,
  onSelect,
}: AmountPercentProps) {
  const balanceNumber = Number(balance);

  function format(value: number) {
    return value
      .toFixed(6)
      .replace(/\.?0+$/, "");
  }

  function handlePercent(percent: number) {
    if (!balanceNumber) return;

    const amount = (balanceNumber * percent) / 100;

    onSelect(format(amount));
  }

  function handleMax() {
    if (!balanceNumber) return;

    let amount = balanceNumber;

    // Sisakan sedikit native coin untuk gas fee
    if (isNative) {
      amount = Math.max(balanceNumber - 0.0005, 0);
    }

    onSelect(format(amount));
  }

  return (
    <div className={`${orbitron.className} flex items-center gap-1.5`}>
      {PERCENTS.map((percent) => (
        <button
          key={percent}
          type="button"
          onClick={() => handlePercent(percent)}
          className="
            flex-1
            rounded-lg
            border
            border-slate-200 dark:border-slate-800/60
            bg-slate-50 dark:bg-[#131823]
            px-2.5
            py-1.5
            text-[11px]
            font-semibold
            text-slate-600 dark:text-slate-400
            transition-all
            duration-200
            hover:border-slate-300 dark:hover:border-slate-700
            hover:bg-slate-100 dark:hover:bg-[#1a2130]
            hover:text-slate-900 dark:hover:text-slate-200
            active:scale-95
          "
        >
          {percent}%
        </button>
      ))}

      <button
        type="button"
        onClick={handleMax}
        className="
          rounded-lg
          bg-blue-600 dark:bg-blue-500
          px-3.5
          py-1.5
          text-[11px]
          font-bold
          text-white
          shadow-sm shadow-blue-500/20
          transition-all
          duration-200
          hover:bg-blue-500 dark:hover:bg-blue-400
          hover:shadow-blue-500/40
          active:scale-95
        "
      >
        MAX
      </button>
    </div>
  );
}