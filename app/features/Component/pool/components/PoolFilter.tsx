"use client";

import { SlidersHorizontal, Globe } from "lucide-react";

import {
  usePoolStore,
  type PoolFilter,
} from "../stores/pool-store";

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
    chainId:8453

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
    <div className="flex flex-col gap-4">
      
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

            dark:border-white/10
            dark:bg-slate-900/60
            dark:text-slate-300

            md:flex
          "
        >
          <Globe size={16} />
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
                focus:ring-cyan-500/30
                active:scale-95

                ${
                  active
                    ? `
                      border-cyan-500 
                      bg-cyan-500 
                      text-white 
                      shadow-lg 
                      shadow-cyan-500/20
                    `
                    : `
                      border-slate-200 
                      bg-white 
                      text-slate-700 
                      
                      hover:border-cyan-400 
                      hover:bg-cyan-50 
                      hover:text-cyan-600 
                      
                      dark:border-white/10 
                      dark:bg-slate-900/60 
                      dark:text-slate-300 
                      
                      dark:hover:border-cyan-500/40 
                      dark:hover:bg-cyan-500/10 
                      dark:hover:text-cyan-400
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
      <hr className="w-full border-slate-200 dark:border-white/10" />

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

            dark:border-white/10
            dark:bg-slate-900/60
            dark:text-slate-300

            md:flex
          "
        >
          <SlidersHorizontal size={16} />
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
                focus:ring-cyan-500/30
                active:scale-95

                ${
                  active
                    ? `
                      border-cyan-500
                      bg-cyan-500
                      text-white
                      shadow-lg
                      shadow-cyan-500/20
                    `
                    : `
                      border-slate-200
                      bg-white
                      text-slate-700

                      hover:border-cyan-400
                      hover:bg-cyan-50
                      hover:text-cyan-600

                      dark:border-white/10
                      dark:bg-slate-900/60
                      dark:text-slate-300

                      dark:hover:border-cyan-500/40
                      dark:hover:bg-cyan-500/10
                      dark:hover:text-cyan-400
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