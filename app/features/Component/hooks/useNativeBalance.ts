"use client";

import { useBalance } from "wagmi";
import { useAccount } from "wagmi";

export function useNativeBalance(chainId: number) {
  const { address } = useAccount();

  return useBalance({
    address,
    chainId,
    query: {
      enabled: !!address,
    },
  });
}