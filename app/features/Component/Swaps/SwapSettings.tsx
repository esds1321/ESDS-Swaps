"use client";

import { Orbitron } from "next/font/google";
import { X } from "lucide-react";
import Slippage from "./settingmodal/Slippage";
import QuoteTimer from "./QuoteTimer";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface SwapSettingsProps {
  open: boolean;
  onClose: () => void;
}

export default function SwapSettings({
  open,
  onClose,
}: SwapSettingsProps) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className={`
        ${orbitron.className}
        fixed inset-0 z-50 flex items-center justify-center
        bg-slate-900/20 dark:bg-black/70 
        backdrop-blur-sm
        transition-colors duration-300
        p-4
      `}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full max-w-[400px] rounded-2xl border
          border-slate-200 dark:border-slate-800/60
          bg-white dark:bg-[#0b0e14]
          shadow-2xl dark:shadow-black/50 
          transition-colors duration-300
        "
      >
        {/* HEADER */}
        <div
          className="
            flex items-center justify-between
            border-b border-slate-200 dark:border-slate-800/60
            px-4 py-3.5
            transition-colors
          "
        >
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 transition-colors">
            Swaps Settings
          </h2>

          <button
            onClick={onClose}
            className="
              flex h-8 w-8 items-center justify-center
              rounded-lg transition-all duration-200
              text-slate-400 dark:text-slate-500
              hover:bg-slate-100 dark:hover:bg-slate-800/80
              hover:text-slate-700 dark:hover:text-slate-300
              active:scale-95
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="space-y-5 p-4 md:p-5">
          <Slippage />
          <QuoteTimer />
        </div>
      </div>
    </div>
  );
}