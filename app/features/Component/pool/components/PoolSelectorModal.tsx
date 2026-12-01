"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";
import { Orbitron } from "next/font/google";

import {
  Search,
  X,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";

import PoolSelectorCard from "./PoolSelectorCard";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect?: () => void;
}

export default function PoolSelectorModal({
  open,
  onClose,
  onSelect,
}: Props) {
  const {
    filteredPools,
    setSelectedPool,
  } = usePoolStore();

  const [search, setSearch] = useState("");

  /* ==========================================================
      EFFECTS
  ========================================================== */
  useEffect(() => {
    if (!open) return;

    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", escape);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", escape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  /* ==========================================================
      MEMO
  ========================================================== */
  const pools = useMemo(() => {
    if (!search.trim()) {
      return filteredPools;
    }

    const keyword = search.toLowerCase();

    return filteredPools.filter(
      (pool) =>
        pool.token0.symbol.toLowerCase().includes(keyword) ||
        pool.token1.symbol.toLowerCase().includes(keyword) ||
        pool.dex.toLowerCase().includes(keyword),
    );
  }, [filteredPools, search]);

  /* ==========================================================
      RENDER
  ========================================================== */
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className={`${orbitron.className}
        fixed inset-0
        z-[70]
        flex
        items-center
        justify-center
        bg-slate-900/40
        p-4
        backdrop-blur-sm
        dark:bg-black/60
      `}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full
          max-w-2xl
          rounded-3xl
          border
          border-slate-200
          bg-white
          shadow-2xl
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
        "
      >
        {/* ====================================================== */}
        {/* HEADER */}
        {/* ====================================================== */}
        <div className="flex items-center justify-between border-b border-slate-200 p-6 dark:border-slate-800/60">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Create Position
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Select a liquidity pool.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              rounded-xl
              border
              border-slate-200
              bg-slate-50
              p-2
              text-slate-500
              transition-colors
              hover:border-blue-500/40
              hover:bg-blue-50
              hover:text-blue-600
              dark:border-slate-800/60
              dark:bg-[#131823]
              dark:text-slate-400
              dark:hover:border-blue-500/40
              dark:hover:bg-blue-500/15
              dark:hover:text-blue-400
            "
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* ====================================================== */}
        {/* SEARCH */}
        {/* ====================================================== */}
        <div className="p-6 pb-4">
          <div
            className="
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-slate-200
              bg-slate-50
              px-4
              py-3
              transition-all
              focus-within:border-blue-500
              focus-within:ring-2
              focus-within:ring-blue-500/20
              dark:border-slate-800/60
              dark:bg-[#131823]
              dark:focus-within:border-blue-400
            "
          >
            <Search
              size={18}
              className="text-blue-600 dark:text-blue-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pair..."
              className="
                w-full
                bg-transparent
                text-slate-900
                outline-none
                placeholder:text-slate-400
                dark:text-white
                dark:placeholder:text-slate-500
              "
            />
          </div>
        </div>

        {/* ====================================================== */}
        {/* LIST */}
        {/* ====================================================== */}
        <div
          className="
            max-h-[520px]
            space-y-3
            overflow-y-auto
            px-6
            pb-6
          "
        >
          {pools.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-800/60 dark:text-slate-400">
              No Pool Found
            </div>
          )}

          {pools.map((pool) => (
            <PoolSelectorCard
              key={pool.poolAddress}
              pool={pool}
              onSelect={(value) => {
                setSelectedPool(value);
                onClose();
                onSelect?.();
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}