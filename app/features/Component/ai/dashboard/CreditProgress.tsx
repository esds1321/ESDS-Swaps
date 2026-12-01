"use client";

import { useMemo } from "react";
import { Orbitron } from "next/font/google";

import { useAIPayment } from "../hooks/useAIPayment";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const MAX_CREDITS = 100;

export default function CreditProgress() {
  const {
    credits,
    loading,
  } = useAIPayment();

  const percent = useMemo(() => {
    if (credits <= 0) {
      return 0;
    }

    return Math.min(
      (credits / MAX_CREDITS) * 100,
      100
    );
  }, [credits]);

  return (
    <div className={`${orbitron.className} min-w-[220px] flex-1`}>
      <div
        className="
          mb-2
          flex
          items-center
          justify-between
          text-[11px]
          font-medium
          tracking-wider
          text-slate-500
          dark:text-slate-400
          sm:text-xs
        "
      >
        <span>Remaining Credits</span>

        <span className="font-bold text-blue-600 dark:text-blue-400">
          {loading ? "Loading..." : credits.toLocaleString()}
        </span>
      </div>

      <div
        className="
          h-2
          overflow-hidden
          rounded-full
          bg-slate-200
          dark:bg-[#131823]
        "
      >
        <div
          className="
            h-full
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-blue-400
            transition-all
            duration-500
            dark:from-blue-500
            dark:to-blue-400
          "
          style={{
            width: `${percent}%`,
          }}
        />
      </div>

      <div
        className="
          mt-2
          flex
          justify-between
          text-[10px]
          font-medium
          tracking-wider
          text-slate-400
          dark:text-slate-500
        "
      >
        <span>0</span>

        <span>{MAX_CREDITS}+</span>
      </div>
    </div>
  );
}