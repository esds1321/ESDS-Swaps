"use client";

import { Orbitron } from "next/font/google";
import { Database } from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function EmptyPool() {
  return (
    <div
      className={`${orbitron.className}
        flex
        flex-col
        items-center
        justify-center
        rounded-3xl
        border
        border-dashed
        border-slate-300 dark:border-slate-800/60
        bg-slate-50 dark:bg-[#0b0e14]/70
        px-6
        py-24
        text-center
        transition-colors
        duration-300
      `}
    >
      <div
        className="
          mb-5
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-full
          bg-blue-50 dark:bg-blue-500/15
          transition-colors
        "
      >
        <Database
          className="text-blue-600 dark:text-blue-400 transition-colors"
          size={30}
        />
      </div>

      <h3 className="text-xl font-semibold text-slate-900 dark:text-white transition-colors">
        No Liquidity Pools
      </h3>

      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400 transition-colors">
        There are currently no liquidity pools available for the selected
        filter.
      </p>
    </div>
  );
}