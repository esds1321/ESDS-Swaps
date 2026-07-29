"use client";

import { useTokenBalance } from "./useTokenBalance";

export function useWalletBalance() {
  const {
    balance,
    isLoading,
    refetch,
  } = useTokenBalance();

  return {
    data: {
      formatted: balance,
    },
    loading: isLoading,
    refetch,
  };
}