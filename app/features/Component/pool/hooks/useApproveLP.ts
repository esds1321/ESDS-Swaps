"use client";

import { useMemo, useState } from "react";
import {
  usePublicClient,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";

import {
  Address,
  erc20Abi,
  maxUint256,
  parseUnits,
} from "viem";

interface UseApproveLPParams {
  lpTokenAddress?: Address;
  routerAddress?: Address;
}

interface ApproveLPArgs {
  amount: string;
  decimals?: number;
  approveMax?: boolean;
}

export function useApproveLP({
  lpTokenAddress,
  routerAddress,
}: UseApproveLPParams) {
  const publicClient = usePublicClient();

  const [isPreparing, setIsPreparing] =
    useState(false);

  const {
    writeContractAsync,
    data: txHash,
    error: writeError,
    isPending: isWriting,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  const approveLP = async ({
    amount,
    decimals = 18,
    approveMax = true,
  }: ApproveLPArgs) => {
    if (!lpTokenAddress)
      throw new Error(
        "LP Token address is missing."
      );

    if (!routerAddress)
      throw new Error(
        "Router address is missing."
      );

    if (!publicClient)
      throw new Error(
        "Public client unavailable."
      );

    const parsedAmount = (() => {
      if (approveMax) {
        return maxUint256;
      }

      try {
        return parseUnits(
          amount || "0",
          decimals
        );
      } catch {
        throw new Error(
          "Invalid LP amount."
        );
      }
    })();

    try {
      setIsPreparing(true);

      const hash =
        await writeContractAsync({
          address: lpTokenAddress,
          abi: erc20Abi,
          functionName: "approve",
          args: [
            routerAddress,
            parsedAmount,
          ],
        });

      await publicClient.waitForTransactionReceipt({
        hash,
      });

      return hash;
    } finally {
      setIsPreparing(false);
    }
  };

  return {
    approveLP,

    txHash,

    isLoading:
      isPreparing ||
      isWriting ||
      isConfirming,

    isPreparing,

    isPendingWallet: isWriting,

    isConfirming,

    isSuccess,

    error:
      writeError ??
      receiptError ??
      null,
  };
}