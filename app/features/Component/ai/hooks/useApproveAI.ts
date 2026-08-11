"use client";

import { useCallback } from "react";

import {
  useChainId,
  usePublicClient,
  useSwitchChain,
  useWriteContract,
} from "wagmi";

import { base } from "wagmi/chains";

import { readContract } from "viem/actions";

import { AI_PAYMENT } from "../contract/aiPayment";
import { AI_PAYMENT_ABI } from "../contract/aiAbi";
import { USDC } from "../contract/usdc";

export interface ApproveAIResult {
  approve: (
    amount: bigint
  ) => Promise<`0x${string}`>;

  approvePackage: () => Promise<`0x${string}`>;

  loading: boolean;
}

export function useApproveAI(): ApproveAIResult {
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

  const approve = useCallback(
    async (
      amount: bigint
    ): Promise<`0x${string}`> => {
      if (!publicClient) {
        throw new Error(
          "Base public client is unavailable."
        );
      }

      if (amount <= 0n) {
        throw new Error(
          "Invalid approval amount."
        );
      }

      await ensureBase();

      try {
        const hash =
          await writeContractAsync({
            address: USDC.address,
            abi: USDC.abi,
            chainId: USDC.chainId,
            functionName: "approve" as const,
            args: [
              AI_PAYMENT.address,
              amount,
            ] as const,
          } as never);

        const receipt =
          await publicClient.waitForTransactionReceipt({
            hash,
          });

        if (
          receipt.status !== "success"
        ) {
          throw new Error(
            "USDC approval failed."
          );
        }

        return hash;
      } catch (error) {
        if (error instanceof Error) {
          const message =
            error.message.toLowerCase();

          if (
            message.includes("rejected")
          ) {
            throw new Error(
              "Approval rejected by user."
            );
          }

          throw error;
        }

        throw new Error(
          "Failed to approve USDC."
        );
      }
    },
    [
      publicClient,
      writeContractAsync,
      ensureBase,
    ]
  );

  const approvePackage =
    useCallback(async () => {
      if (!publicClient) {
        throw new Error(
          "Base public client is unavailable."
        );
      }

      await ensureBase();

      const result =
        await readContract(
          publicClient,
          {
            address:
              AI_PAYMENT.address,
            abi:
              AI_PAYMENT_ABI,
            functionName:
              "packageInfo",
          }
        ) as readonly [
          bigint,
          bigint
        ];

      const price =
        result[0];

      return approve(price);
    }, [
      publicClient,
      approve,
      ensureBase,
    ]);

  return {
    approve,
    approvePackage,
    loading: isPending,
  };
}

export default useApproveAI;