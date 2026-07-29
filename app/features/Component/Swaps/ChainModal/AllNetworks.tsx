"use client";

import ChainGroup from "./ChainGroup";
import type { ChainInfo } from "@/app/types/chain";

interface AllNetworksProps {
  chains: ChainInfo[];
  selectedChainId: number;
  onSelect: (chain: ChainInfo) => void;
}

export default function AllNetworks({
  chains,
  selectedChainId,
  onSelect,
}: AllNetworksProps) {
  return (
    <ChainGroup
      title="All Networks"
      chains={chains}
      selectedChainId={selectedChainId}
      onSelect={onSelect}
      emptyMessage="No networks found."
    />
  );
}