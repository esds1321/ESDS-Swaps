"use client";

import { useChainStore } from "@/app/store/chain-store";
import { useTokenStore } from "@/app/store/token-store";
import { useSwapStore } from "@/app/store/swap-store";

export function useSwap() {
  const chain = useChainStore();
  const token = useTokenStore();
  const swap = useSwapStore();

  const canSwap =
  Number(token.fromAmount) > 0 &&
  chain.fromChain !== chain.toChain &&
  token.fromToken !== token.toToken &&
  token.fromAmount !== "";

  return {
    chain,
    token,
    swap,
    canSwap,
  };
}