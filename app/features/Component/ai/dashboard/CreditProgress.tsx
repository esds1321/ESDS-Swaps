"use client";

import { useMemo } from "react";

import { useAIPayment } from "../hooks/useAIPayment";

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
    <div className="min-w-[220px] flex-1">
      <div
        className="
          mb-2
          flex
          items-center
          justify-between

          text-xs

          text-slate-500
          dark:text-slate-400
        "
      >
        <span>Remaining Credits</span>

        <span>
          {loading ? "Loading..." : credits.toLocaleString()}
        </span>
      </div>

      <div
        className="
          h-2
          overflow-hidden
          rounded-full

          bg-slate-200
          dark:bg-slate-800
        "
      >
        <div
          className="
            h-full
            rounded-full

            bg-gradient-to-r
            from-emerald-500
            via-cyan-500
            to-sky-500

            transition-all
            duration-500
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

          text-[11px]

          text-slate-400
        "
      >
        <span>0</span>

        <span>{MAX_CREDITS}+</span>
      </div>
    </div>
  );
}