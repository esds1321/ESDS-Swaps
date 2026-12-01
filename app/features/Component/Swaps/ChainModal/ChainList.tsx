"use client";

import { Orbitron } from "next/font/google";
import PopularNetworks from "./PopularNetworks";
import AllNetworks from "./AllNetworks";

import type { ChainInfo } from "@/app/types/chain";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface ChainListProps {
  popularChains: ChainInfo[];
  allChains: ChainInfo[];
  selectedChainId: number;
  onSelect: (chain: ChainInfo) => void;
}

export default function ChainList({
  popularChains,
  allChains,
  selectedChainId,
  onSelect,
}: ChainListProps) {
  return (
    <div
      className={`
        ${orbitron.className}
        flex
        flex-col
        w-full
        gap-6
      `}
    >
      {popularChains.length > 0 && (
        <PopularNetworks
          chains={popularChains}
          selectedChainId={selectedChainId}
          onSelect={onSelect}
        />
      )}

      {allChains.length > 0 ? (
        <AllNetworks
          chains={allChains}
          selectedChainId={selectedChainId}
          onSelect={onSelect}
        />
      ) : (
        <div
          className="
            flex
            h-28
            items-center
            justify-center
            rounded-2xl
            border
            border-dashed
            border-border
            bg-muted/20
            text-sm
            text-muted-foreground
          "
        >
          No networks found.
        </div>
      )}
    </div>
  );
}