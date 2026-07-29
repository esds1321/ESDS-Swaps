"use client";

import { useMemo } from "react";

import { useAccount } from "wagmi";

import { useAIPayment } from "./useAIPayment";

export function useAIChatGuard() {
  const { isConnected } = useAccount();

  const {
    credits,
    loading,
  } = useAIPayment();

  return useMemo(() => {
    // Saat masih loading jangan lakukan validasi
    if (loading) {
      return {
        loading: true,

        credits,

        canChat: false,

        needsWallet: false,

        needsCredits: false,
      };
    }

    const needsWallet = !isConnected;

    const needsCredits =
      isConnected &&
      credits <= 0;

    const canChat =
      isConnected &&
      credits > 0;

    return {
      loading: false,

      credits,

      canChat,

      needsWallet,

      needsCredits,
    };
  }, [
    isConnected,
    credits,
    loading,
  ]);
}