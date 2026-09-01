"use client";

import { useAccount, useBalance } from "wagmi";
import { TokenInfo } from "@/app/types/token";
import { isNativeToken } from "@/app/utills/token";

export function useTokenBalance(token?: TokenInfo) {
  const { address } = useAccount();

  // Native Coin
  const nativeBalance = useBalance({
    address,
    chainId: token?.chainId,
    query: {
      enabled: !!address && !!token && isNativeToken(token),
      refetchInterval: 5000, // Otomatis refetch saldo setiap 5 detik
    },
  });

  // ERC20
  const tokenBalance = useBalance({
    address,
    chainId: token?.chainId,
    token: token?.address as `0x${string}`,
    query: {
      enabled: !!address && !!token && !isNativeToken(token),
      refetchInterval: 5000, // Otomatis refetch saldo setiap 5 detik
    },
  });

  const data = isNativeToken(token) ? nativeBalance.data : tokenBalance.data;

  return {
    balance: data?.formatted ?? "0",
    symbol: data?.symbol ?? "",
    refetch: isNativeToken(token) ? nativeBalance.refetch : tokenBalance.refetch,
    isLoading: nativeBalance.isLoading || tokenBalance.isLoading,
  };
}