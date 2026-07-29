"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Search,
  X,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";

import PoolSelectorCard from "./PoolSelectorCard";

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
      className="
        fixed inset-0
        z-[70]
        flex
        items-center
        justify-center
        bg-slate-900/40
        backdrop-blur-sm
        p-4
        dark:bg-black/60
      "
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
          dark:border-slate-800
          dark:bg-[#07111f]
        "
      >
        {/* ====================================================== */}
        {/* HEADER */}
        {/* ====================================================== */}
        <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800/50">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Create Position
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Select a liquidity pool.
            </p>
          </div>

          <button
            onClick={onClose}
            className="
              rounded-full
              p-2
              text-slate-500
              transition-colors
              hover:bg-slate-100
              hover:text-slate-900
              dark:text-slate-400
              dark:hover:bg-slate-800
              dark:hover:text-white
            "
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
              dark:border-slate-800
              dark:bg-slate-900/60
            "
          >
            <Search
              size={18}
              className="text-slate-400 dark:text-slate-500"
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
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-800 dark:text-slate-400">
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