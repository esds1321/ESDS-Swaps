"use client";

import { useEffect, useMemo, useState } from "react";
import { Orbitron } from "next/font/google";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

import ChainHeader from "./ChainHeader";
import ChainSearch from "./ChainSearch";
import ChainSidebar from "./ChainSidebar";
import ChainList from "./ChainList";

import { CHAINS } from "@/app/configs/chains";

import type { ChainInfo } from "@/app/types/chain";
import type { ChainModalBaseProps } from "../ChainModal/types";

const orbitron = Orbitron({
  subsets: ["latin"],
});

const POPULAR_CHAIN_IDS = [
  8453,   // Base
  1,      // Ethereum
  56,     // BNB
  42161,  // Arbitrum
  137,    // Polygon
  10,     // Optimism
];

export default function ChainModal({
  open,
  onOpenChange,
  selectedChainId,
  onSelect,
}: ChainModalBaseProps) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!open) {
      setSearch("");
    }
  }, [open]);

  const sortedChains = useMemo(() => {
    return [...CHAINS].sort((a, b) => {
      const aPopular = POPULAR_CHAIN_IDS.includes(a.id);
      const bPopular = POPULAR_CHAIN_IDS.includes(b.id);

      if (aPopular && !bPopular) return -1;
      if (!aPopular && bPopular) return 1;

      return a.name.localeCompare(b.name);
    });
  }, []);

  const filteredChains = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return sortedChains;
    }

    return sortedChains.filter((chain) => {
      return (
        chain.name.toLowerCase().includes(keyword) ||
        chain.symbol.toLowerCase().includes(keyword) ||
        chain.shortName.toLowerCase().includes(keyword) ||
        chain.nativeCurrency.symbol
          .toLowerCase()
          .includes(keyword) ||
        String(chain.id).includes(keyword)
      );
    });
  }, [search, sortedChains]);

  const popularChains = useMemo(() => {
    return filteredChains.filter((chain) =>
      POPULAR_CHAIN_IDS.includes(chain.id)
    );
  }, [filteredChains]);

  const allChains = useMemo(() => {
    return filteredChains.filter(
      (chain) => !POPULAR_CHAIN_IDS.includes(chain.id)
    );
  }, [filteredChains]);

  const handleSelect = (chain: ChainInfo) => {
    setSearch("");

    onSelect(chain);

    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent
        showCloseButton={false}
        className={`
          ${orbitron.className}
          h-[90dvh]
          max-h-[90dvh]

          w-[calc(100vw-24px)]
          max-w-sm
          md:max-w-4xl

          overflow-hidden

          rounded-3xl
          border
          border-border
          bg-background
          p-0
          shadow-2xl
        `}
      >
        <div className="flex h-full w-full overflow-hidden">

          {/* Sidebar */}

          <ChainSidebar
            chains={filteredChains}
            selectedChainId={selectedChainId}
            onSelect={handleSelect}
          />

          {/* Right Content */}

          <div className="flex flex-1 min-w-0 flex-col overflow-hidden">

            <DialogHeader className="shrink-0 p-0">

              <DialogTitle className="sr-only">
                Select Network
              </DialogTitle>

              <ChainHeader
                onClose={() => onOpenChange(false)}
              />

              <div className="border-b border-border p-4">

                <ChainSearch
                  value={search}
                  onChange={setSearch}
                  placeholder={`Search ${filteredChains.length} networks...`}
                />

              </div>

            </DialogHeader>

            <div className="flex flex-1 min-h-0 flex-col overflow-hidden">

              {filteredChains.length === 0 ? (

                <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
                  No networks found.
                </div>

              ) : (

                <ChainList
                  popularChains={popularChains}
                  allChains={allChains}
                  selectedChainId={selectedChainId}
                  onSelect={handleSelect}
                />

              )}

            </div>

          </div>

        </div>

      </DialogContent>
    </Dialog>
  );
}