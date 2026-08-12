"use client";

import { useCallback } from "react";

import {
  useChainId,
  usePublicClient,
  useSwitchChain,
  useWriteContract,
} from "wagmi";

import { base } from "wagmi/chains";

import { AI_PAYMENT } from "../contract/aiPayment";

export interface BuyCreditsResult {
  buyCredits: () => Promise<`0x${string}`>;
  loading: boolean;
}

export function useBuyCredits(): BuyCreditsResult {
  const chainId =
    useChainId();

  const {
    switchChainAsync,
  } = useSwitchChain();

  const publicClient =
    usePublicClient({
      chainId: base.id,
    });

  const {
    writeContractAsync,
    isPending,
  } = useWriteContract();

  const ensureBase =
    useCallback(async () => {
      if (chainId !== base.id) {
        await switchChainAsync({
          chainId: base.id,
        });
      }
    }, [
      chainId,
      switchChainAsync,
    ]);

  const buyCredits =
    useCallback(
      async (): Promise<`0x${string}`> => {
        if (!publicClient) {
          throw new Error(
            "Base public client is unavailable."
          );
        }

        await ensureBase();

        try {
          const hash =
            await writeContractAsync({
              ...AI_PAYMENT,
              functionName: "buyCredits",
              args: [],
            } as any);

          const receipt =
            await publicClient.waitForTransactionReceipt(
              {
                hash,
              }
            );

          if (
            receipt.status !==
            "success"
          ) {
            throw new Error(
              "Purchase transaction failed."
            );
          }

          return hash;
        } catch (error) {
          if (error instanceof Error) {
            const message =
              error.message.toLowerCase();

            if (
              message.includes(
                "rejected"
              )
            ) {
              throw new Error(
                "Transaction rejected by user."
              );
            }

            throw error;
          }

          throw new Error(
            "Failed to purchase AI credits."
          );
        }
      },
      [
        publicClient,
        writeContractAsync,
        ensureBase,
      ]
    );

  return {
    buyCredits,
    loading: isPending,
  };
}

export default useBuyCredits;