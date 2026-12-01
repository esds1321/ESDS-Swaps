"use client";

import { Orbitron } from "next/font/google";
import { SlidersHorizontal, Globe } from "lucide-react";

import {
  usePoolStore,
  type PoolFilter,
} from "../stores/pool-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

const filters: PoolFilter[] = [
  "All",
  "Stable",
  "Volatile",
  "Highest APR",
  "Highest TVL",
];

const networks = [
  {
    label: "All",
    chainId: null,
  },
  {
    label: "Ethereum",
    chainId: 1,
  },
  {
    label: "BNB",
    chainId: 56,
  },
  {
    label: "Polygon",
    chainId: 137,
  },
  {
    label: "Base",
    chainId: 8453,
  },
];

export default function PoolFilter() {
  const {
    filter,
    setFilter,
    selectedChain,
    setSelectedChain,
  } = usePoolStore();

  return (
    <div className={`${orbitron.className} flex flex-col gap-4`}>
      {/* --- BARIS 1: NETWORK FILTER --- */}
      <div className="flex flex-wrap items-center gap-2 md:gap-3">
        <div
          className="
            hidden
            items-center
            gap-2
            rounded-full
            border
            border-slate-200
            bg-white
            px-4
            py-2
            text-sm
            font-medium
            text-slate-600
            transition-colors
            dark:border-slate-800/60
            dark:bg-[#0b0e14]
            dark:text-slate-300
            md:flex
          "
        >
          <Globe size={16} className="text-blue-600 dark:text-blue-400" />
          Network
        </div>

        {networks.map((network) => {
          const active = selectedChain === network.chainId;

          return (
            <button
              key={network.label}
              type="button"
              onClick={() => setSelectedChain(network.chainId)}
              className={`
                rounded-full
                border
                px-4
                py-2
                text-sm
                font-medium
                transition-all
                duration-200
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500/30
                active:scale-95

                ${
                  active
                    ? `
                      border-blue-600
                      bg-blue-600
                      text-white
                      shadow-lg
                      shadow-blue-500/20
                      dark:border-blue-500
                      dark:bg-blue-500
                    `
                    : `
                      border-slate-200
                      bg-white
                      text-slate-700
                      hover:border-blue-500/40
                      hover:bg-blue-50
                      hover:text-blue-600
                      dark:border-slate-800/60
                      dark:bg-[#0b0e14]
                      dark:text-slate-300
                      dark:hover:border-blue-500/40
                      dark:hover:bg-blue-500/15
                      dark:hover:text-blue-400
                    `
                }
              `}
            >
              {network.label}
            </button>
          );
        })}
      </div>

      {/* --- GARIS PEMBATAS (DIVIDER) --- */}
      <hr className="w-full border-slate-200 dark:border-slate-800/60" />

      {/* --- BARIS 2: POOL TYPE FILTER --- */}
      <div className="flex flex-wrap items-center gap-2 md:gap-3">
        <div
          className="
            hidden
            items-center
            gap-2
            rounded-full
            border
            border-slate-200
            bg-white
            px-4
            py-2
            text-sm
            font-medium
            text-slate-600
            transition-colors
            dark:border-slate-800/60
            dark:bg-[#0b0e14]
            dark:text-slate-300
            md:flex
          "
        >
          <SlidersHorizontal
            size={16}
            className="text-blue-600 dark:text-blue-400"
          />
          Filters
        </div>

        {filters.map((item) => {
          const active = filter === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`
                rounded-full
                border
                px-4
                py-2
                text-sm
                font-medium
                transition-all
                duration-200
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500/30
                active:scale-95

                ${
                  active
                    ? `
                      border-blue-600
                      bg-blue-600
                      text-white
                      shadow-lg
                      shadow-blue-500/20
                      dark:border-blue-500
                      dark:bg-blue-500
                    `
                    : `
                      border-slate-200
                      bg-white
                      text-slate-700
                      hover:border-blue-500/40
                      hover:bg-blue-50
                      hover:text-blue-600
                      dark:border-slate-800/60
                      dark:bg-[#0b0e14]
                      dark:text-slate-300
                      dark:hover:border-blue-500/40
                      dark:hover:bg-blue-500/15
                      dark:hover:text-blue-400
                    `
                }
              `}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}