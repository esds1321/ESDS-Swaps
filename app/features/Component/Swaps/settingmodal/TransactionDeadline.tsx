"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";

import { useSwapStore } from "@/app/store/swap-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function TransactionDeadline() {
  const swapStore = useSwapStore() as any;
  const {
    transactionDeadline,
    setTransactionDeadline,
  } = swapStore;

  const [value, setValue] = useState(
    transactionDeadline.toString()
  );

  function handleBlur() {
    const minutes = Number(value);

    if (
      Number.isNaN(minutes) ||
      minutes < 1
    ) {
      setValue(
        transactionDeadline.toString()
      );
      return;
    }

    const safeValue = Math.min(
      minutes,
      180
    );

    setTransactionDeadline(
      safeValue
    );

    setValue(
      safeValue.toString()
    );
  }

  return (
    <div className={`${orbitron.className} space-y-3`}>

      <div>

        <h3 className="text-sm font-semibold text-white">
          Transaction Deadline
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          Cancel the swap if it has not
          been mined within this time.
        </p>

      </div>

      <div className="flex items-center gap-3">

        <input
          type="number"
          min={1}
          max={180}
          value={value}
          onChange={(e) =>
            setValue(e.target.value)
          }
          onBlur={handleBlur}
          className="
            h-11
            w-24
            rounded-xl
            border
            border-slate-700
            bg-slate-800
            px-3
            text-center
            text-white
            outline-none
            transition
            focus:border-cyan-500
          "
        />

        <span className="text-sm text-slate-400">
          Minutes
        </span>

      </div>

    </div>
  );
}