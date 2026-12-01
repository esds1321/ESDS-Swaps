"use client";

import Image from "next/image";
import { Orbitron } from "next/font/google";
import { Check } from "lucide-react";

import type { ChainInfo } from "@/app/types/chain";
import { getChainLogo } from "@/app/configs/chains";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface ChainItemProps {
  chain: ChainInfo;
  selected?: boolean;
  onClick: (chain: ChainInfo) => void;
}

export default function ChainItem({
  chain,
  selected = false,
  onClick,
}: ChainItemProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(chain)}
      aria-pressed={selected}
      className={[
        orbitron.className,
        "group flex w-full shrink-0 items-center justify-between rounded-2xl border px-4 py-3", // <--- TAMBAHKAN shrink-0 DI SINI
        "transition-all duration-200",
        selected
          ? "border-blue-500/40 bg-blue-50 shadow-sm dark:border-blue-500/40 dark:bg-blue-500/10"
          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800",
      ].join(" ")}
    >
      {/* Left */}
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            overflow-hidden
            rounded-full
            border
            border-slate-200
            bg-white

            dark:border-slate-700
            dark:bg-slate-800
          "
        >
          <Image
            src={getChainLogo(chain.id)}
            alt={chain.name}
            width={28}
            height={28}
            unoptimized
            className="object-contain"
          />
        </div>

        <div className="min-w-0 text-left">
          <p
            className="
              truncate
              text-sm
              font-semibold
              text-slate-900

              dark:text-white
            "
          >
            {chain.name}
          </p>

          <p
            className="
              truncate
              text-xs
              text-slate-500

              dark:text-slate-400
            "
          >
            {chain.shortName || chain.symbol}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex shrink-0 items-center gap-3">
        <div
          className="
            rounded-full
            border
            border-slate-200
            bg-slate-100
            px-2.5
            py-1

            dark:border-slate-700
            dark:bg-slate-800
          "
        >
          <span
            className="
              text-[11px]
              font-semibold
              uppercase
              tracking-wide
              text-slate-600

              dark:text-slate-300
            "
          >
            {chain.nativeCurrency.symbol}
          </span>
        </div>

        <div
          className={[
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-200", // <--- TAMBAHKAN shrink-0 pada checkmark untuk keamanan ekstra
            selected
              ? "bg-blue-600 opacity-100"
              : "opacity-0 group-hover:opacity-30",
          ].join(" ")}
        >
          <Check
            size={14}
            className={selected ? "text-white" : "text-slate-400"}
          />
        </div>
      </div>
    </button>
  );
}