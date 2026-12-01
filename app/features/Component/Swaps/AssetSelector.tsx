"use client";

import { Orbitron } from "next/font/google";
import { ChevronDown } from "lucide-react";

import type { ChainInfo } from "@/app/types/chain";
import type { TokenInfo } from "@/app/types/token";

import TokenLogo from "@/app/features/Component/common/TokenLogo";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface AssetSelectorProps {
  chain?: ChainInfo | null;
  token?: TokenInfo | null;
  onClick: () => void;
}

export default function AssetSelector({
  chain,
  token,
  onClick,
}: AssetSelectorProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        ${orbitron.className}
        group

        flex
        w-full
        items-center
        justify-between

        rounded-2xl

        border
        border-slate-200
        dark:border-transparent

        bg-white
        dark:bg-black/30

        px-3.5
        py-2.5

        transition-all
        duration-200

        hover:border-blue-500/40
        hover:bg-slate-50
        dark:hover:bg-black/50

        active:scale-[0.99]
      `}
    >
      <div className="flex min-w-0 items-center gap-3">
        {token && chain ? (
          <TokenLogo token={token} chain={chain} size={36} />
        ) : (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-white/5" />
        )}

        <div className="min-w-0 text-left flex flex-col justify-center">
          <div
            className="
              truncate
              text-sm
              font-semibold
              leading-none
              text-slate-900
              dark:text-slate-100
            "
          >
            {token?.symbol ?? "Select Token"}
          </div>

          <div
            className="
              mt-1.5
              truncate
              text-[11px]
              leading-none
              text-slate-500
              dark:text-slate-400
            "
          >
            {chain?.name ?? "Select Network"}
          </div>
        </div>
      </div>

      <ChevronDown
        className="
          h-4
          w-4
          shrink-0

          text-slate-400
          dark:text-slate-500

          transition-transform
          duration-200

          group-hover:translate-y-0.5
          group-hover:text-slate-700
          dark:group-hover:text-slate-300
        "
      />
    </button>
  );
}