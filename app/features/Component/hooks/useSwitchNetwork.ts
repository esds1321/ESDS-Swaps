"use client";

import { useCallback, useEffect } from "react";
import { useAccount, useSwitchChain } from "wagmi";

import { useChainStore } from "@/app/store/chain-store";

export function useSwitchNetwork() {
  const { chain, isConnected } = useAccount();

  const { fromChain } = useChainStore();

  const {
    switchChainAsync,
    isPending,
  } = useSwitchChain();

  const needSwitch =
    Boolean(
      isConnected &&
        chain &&
        fromChain &&
        chain.id !== fromChain.id
    );

  const switchNetwork = useCallback(async () => {
    if (!isConnected) {
      throw new Error("Wallet not connected");
    }

    if (!fromChain) {
      throw new Error("Source chain not selected");
    }

    if (!needSwitch) {
      return;
    }

    try {
      await switchChainAsync({
        chainId: fromChain.id,
      });
    } catch (error) {
      if (error instanceof Error) {
        const message = error.message.toLowerCase();

        if (
          message.includes("user rejected") ||
          message.includes("rejected") ||
          message.includes("denied")
        ) {
          throw new Error("Network switch rejected");
        }

        throw new Error(error.message);
      }

      throw new Error("Failed to switch network");
    }
  }, [
    isConnected,
    fromChain,
    needSwitch,
    switchChainAsync,
  ]);

  // Auto switch ketika chain di UI berubah
  useEffect(() => {
    if (!needSwitch) return;

    switchNetwork().catch(() => {
      // abaikan jika user menolak popup
    });
  }, [needSwitch, switchNetwork]);

  return {
    needSwitch,
    switchNetwork,
    switching: isPending,
    currentChain: chain,
    targetChain: fromChain,
  };
}