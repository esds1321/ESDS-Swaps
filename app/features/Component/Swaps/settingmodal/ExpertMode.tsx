"use client";

import { Orbitron } from "next/font/google";
import { AlertTriangle } from "lucide-react";

import { useSwapStore } from "@/app/store/swap-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function ExpertMode() {
  const expertMode = useSwapStore((state: any) => state.expertMode);
  const setExpertMode = useSwapStore((state: any) => state.setExpertMode);

  return (
    <div
      className={`
      ${orbitron.className}
      rounded-2xl
      border
      border-white/10
      bg-slate-800/40
      p-4
      `}
    >
      <div className="flex items-start justify-between">

        <div>

          <div className="flex items-center gap-2">

            <AlertTriangle
              size={16}
              className={
                expertMode
                  ? "text-amber-400"
                  : "text-slate-500"
              }
            />

            <h3 className="font-semibold">
              Expert Mode
            </h3>

          </div>

          <p
            className="
            mt-1
            text-sm
            text-slate-400
            "
          >
            Skip confirmation before sending swap transactions.
            Only enable this if you understand the risks.
          </p>

        </div>

        <button
          type="button"
          onClick={() =>
            setExpertMode(!expertMode)
          }
          className={`
            relative
            h-7
            w-12
            rounded-full
            transition-all
            duration-300
            ${
              expertMode
                ? "bg-cyan-500"
                : "bg-slate-700"
            }
          `}
        >
          <span
            className={`
              absolute
              top-1
              h-5
              w-5
              rounded-full
              bg-white
              transition-all
              duration-300
              ${
                expertMode
                  ? "left-6"
                  : "left-1"
              }
            `}
          />
        </button>

      </div>

      {expertMode && (
        <div
          className="
          mt-4
          rounded-xl
          border
          border-amber-500/30
          bg-amber-500/10
          p-3
          text-xs
          text-amber-300
          "
        >
          Expert Mode bypasses the swap confirmation screen.
          Incorrect swaps cannot be reversed.
        </div>
      )}
    </div>
  );
}