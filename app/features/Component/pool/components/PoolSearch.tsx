"use client";

import { Search, X } from "lucide-react";

import { usePoolStore } from "../stores/pool-store";

export default function PoolSearch() {
  const {
    search,
    setSearch,
  } = usePoolStore();

  return (
    <div className="relative flex-1">
      {/* Search Icon */}

      <Search
        size={18}
        className="
          pointer-events-none
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-slate-400
          dark:text-slate-500
        "
      />

      {/* Input */}

      <input
        type="text"
        value={search ?? ""}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        placeholder="Search pools (ETH, BTC, USDC...)"
        spellCheck={false}
        autoComplete="off"
        className="
          h-12
          w-full
          rounded-2xl
          border
          border-slate-200
          bg-white
          pl-11
          pr-11
          text-sm
          text-slate-900
          outline-none
          transition-all
          duration-200

          placeholder:text-slate-400

          focus:border-cyan-500
          focus:ring-2
          focus:ring-cyan-500/20

          dark:border-white/10
          dark:bg-slate-900/60
          dark:text-white
          dark:placeholder:text-slate-500
        "
      />

      {/* Clear Button */}

      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="
            absolute
            right-3
            top-1/2
            flex
            h-7
            w-7
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            text-slate-400
            transition-colors

            hover:bg-slate-100
            hover:text-slate-700

            dark:hover:bg-white/10
            dark:hover:text-white
          "
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}