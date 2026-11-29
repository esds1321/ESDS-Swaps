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
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-500/20
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
          dark:text-white
          dark:placeholder:text-slate-500
          dark:focus:border-blue-400
          dark:focus:ring-blue-500/20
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
            hover:bg-blue-50
            hover:text-blue-600
            dark:hover:bg-blue-500/15
            dark:hover:text-blue-400
          "
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}