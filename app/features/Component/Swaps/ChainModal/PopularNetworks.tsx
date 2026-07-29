"use client";

import ChainGroup from "./ChainGroup";
import type { ChainInfo } from "@/app/types/chain";

interface PopularNetworksProps {
  chains: ChainInfo[];
  selectedChainId: number;
  onSelect: (chain: ChainInfo) => void;
}

export default function PopularNetworks({
  chains,
  selectedChainId,
  onSelect,
}: PopularNetworksProps) {
  if (chains.length === 0) {
    return null;
  }

  return (
    <ChainGroup
      title="Popular Networks"
      chains={chains}
      selectedChainId={selectedChainId}
      onSelect={onSelect}
    />
  );
}