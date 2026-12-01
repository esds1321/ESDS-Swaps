"use client";

import Image from "next/image";
import { Orbitron } from "next/font/google";
import { Star, Flame } from "lucide-react";

import type { ChainInfo } from "@/app/types/chain";
import { getChainLogo } from "@/app/configs/chains";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface ChainSidebarProps {
  chains: ChainInfo[];
  selectedChainId: number;
  onSelect: (chain: ChainInfo) => void;
}

const POPULAR_CHAIN_IDS = [
  8453,   // Base
  1,      // Ethereum
  56,     // BNB
  42161,  // Arbitrum
  137,    // Polygon
  10,     // Optimism
];


export default function ChainSidebar({
  chains,
  selectedChainId,
  onSelect,
}: ChainSidebarProps) {
  const popularChains = chains.filter((chain) =>
    POPULAR_CHAIN_IDS.includes(chain.id)
  );

  const otherChains = chains.filter(
    (chain) => !POPULAR_CHAIN_IDS.includes(chain.id)
  );

  return (
    <aside
      className={`
        ${orbitron.className}
        hidden
        md:flex
        flex-col

        h-full
        min-h-0

        w-64
        shrink-0

        overflow-hidden

        border-r
        border-border

        bg-muted/20
      `}
    >
      {/* Header */}

      <div className="border-b border-border px-4 py-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Networks
        </h3>
      </div>

      {/* Scroll */}

      <div
        className="
          flex
          flex-1
          min-h-0
          flex-col

          overflow-y-auto

          px-2
          py-3

          scrollbar-thin
          scrollbar-thumb-border
          scrollbar-track-transparent
        "
      >
        {/* Popular */}

        {popularChains.length > 0 && (
          <>
            <div className="mb-2 flex items-center gap-2 px-2">
              <Flame
                size={14}
                className="text-orange-500"
              />

              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Popular
              </span>
            </div>

            <div className="space-y-1">
              {popularChains.map((chain) => (
                <ChainButton
                  key={chain.id}
                  chain={chain}
                  selected={chain.id === selectedChainId}
                  onClick={() => onSelect(chain)}
                />
              ))}
            </div>
          </>
        )}

        {/* Divider */}

        {otherChains.length > 0 && (
          <div className="my-4 border-t border-border" />
        )}

        {/* All Networks */}

        {otherChains.length > 0 && (
          <>
            <div className="mb-2 px-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                All Networks
              </span>
            </div>

            <div className="space-y-1">
              {otherChains.map((chain) => (
                <ChainButton
                  key={chain.id}
                  chain={chain}
                  selected={chain.id === selectedChainId}
                  onClick={() => onSelect(chain)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  );
}

interface ChainButtonProps {
  chain: ChainInfo;
  selected: boolean;
  onClick: () => void;
}

function ChainButton({
  chain,
  selected,
  onClick,
}: ChainButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group
        flex
        w-full
        items-center
        gap-3

        rounded-xl

        px-3
        py-2.5

        transition-all

        ${
          selected
            ? "bg-primary text-primary-foreground shadow"
            : "hover:bg-accent hover:text-accent-foreground"
        }
      `}
    >
      <Image
        src={getChainLogo(chain.id)}
        alt={chain.name}
        width={24}
        height={24}
        unoptimized
        className="shrink-0 rounded-full"
      />

      <div className="min-w-0 flex-1 text-left">
        <div className="truncate text-sm font-medium">
          {chain.name}
        </div>

        <div
          className={`
            text-xs

            ${
              selected
                ? "text-primary-foreground/70"
                : "text-muted-foreground"
            }
          `}
        >
          {chain.nativeCurrency.symbol}
        </div>
      </div>

      {selected && (
        <Star
          size={14}
          className="shrink-0 fill-current"
        />
      )}
    </button>
  );
}