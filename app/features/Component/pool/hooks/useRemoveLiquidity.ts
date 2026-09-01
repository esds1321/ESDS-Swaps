"use client";

import { useCallback, useState, useMemo } from "react";
import {
  useAccount,
  useSendTransaction,
  useWaitForTransactionReceipt,
} from "wagmi";
import { Address, concatHex, encodeFunctionData, parseUnits } from "viem";
import { BUILDER_DATA_SUFFIX } from "@/app/configs/builderCode";

/* ==========================================================
   ABI
========================================================== */
const ROUTER_ABI = [
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "removeLiquidity",
    inputs: [
      { name: "tokenA", type: "address" },
      { name: "tokenB", type: "address" },
      { name: "liquidity", type: "uint256" },
      { name: "amountAMin", type: "uint256" },
      { name: "amountBMin", type: "uint256" },
      { name: "to", type: "address" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [
      { name: "amountA", type: "uint256" },
      { name: "amountB", type: "uint256" },
    ],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "removeLiquidityETH",
    inputs: [
      { name: "token", type: "address" },
      { name: "liquidity", type: "uint256" },
      { name: "amountTokenMin", type: "uint256" },
      { name: "amountETHMin", type: "uint256" },
      { name: "to", type: "address" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [
      { name: "amountToken", type: "uint256" },
      { name: "amountETH", type: "uint256" },
    ],
  },
] as const;

/* ==========================================================
   INTERFACES & TYPES
========================================================== */
interface UseRemoveLiquidityParams {
  routerAddress?: Address;
}

export interface RemoveLiquidityArgs {
  tokenA: Address;
  tokenB: Address;
  isNativeA?: boolean;
  isNativeB?: boolean;
  
  lpAmount: string;
  lpDecimals?: number; 

  amountAMinRaw: bigint;
  amountBMinRaw: bigint;

  deadlineMinutes?: number;
}

/* ==========================================================
   HOOK
========================================================== */
export function useRemoveLiquidity({
  routerAddress,
}: UseRemoveLiquidityParams) {
  const { address } = useAccount();
  const [isPreparing, setIsPreparing] = useState(false);

  const {
    sendTransactionAsync,
    data: txHash,
    error: writeError,
    isPending: isWriting,
  } = useSendTransaction();

  const {
    isLoading: isConfirming,
    isSuccess,
    error: receiptError,
    refetch: refetchReceipt,
  } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  const removeLiquidity = useCallback(
    async ({
      tokenA,
      tokenB,
      isNativeA = false,
      isNativeB = false,
      lpAmount,
      lpDecimals = 18,
      amountAMinRaw,
      amountBMinRaw,
      deadlineMinutes = 20,
    }: RemoveLiquidityArgs) => {
      if (!address) {
        throw new Error("Wallet not connected.");
      }

      if (!routerAddress) {
        throw new Error("Router address is missing.");
      }

      if (isNativeA && isNativeB) {
        throw new Error("Only one native token is supported.");
      }

      if (!lpAmount || Number(lpAmount) <= 0) {
        throw new Error("Invalid LP amount.");
      }

      if (amountAMinRaw < 0n) {
        throw new Error("Invalid minimum token A.");
      }
      if (amountBMinRaw < 0n) {
        throw new Error("Invalid minimum token B.");
      }

      let liquidity: bigint;
      try {
        liquidity = parseUnits(lpAmount, lpDecimals);
      } catch {
        throw new Error("Invalid LP amount format.");
      }

      try {
        setIsPreparing(true);

        const deadline = BigInt(
          Math.floor(Date.now() / 1000) + deadlineMinutes * 60
        );

        let rawCalldata: `0x${string}`;

        if (isNativeA) {
          rawCalldata = encodeFunctionData({
            abi: ROUTER_ABI,
            functionName: "removeLiquidityETH",
            args: [
              tokenB,
              liquidity,
              amountBMinRaw,
              amountAMinRaw,
              address,
              deadline,
            ],
          });
        } else if (isNativeB) {
          rawCalldata = encodeFunctionData({
            abi: ROUTER_ABI,
            functionName: "removeLiquidityETH",
            args: [
              tokenA,
              liquidity,
              amountAMinRaw,
              amountBMinRaw,
              address,
              deadline,
            ],
          });
        } else {
          rawCalldata = encodeFunctionData({
            abi: ROUTER_ABI,
            functionName: "removeLiquidity",
            args: [
              tokenA,
              tokenB,
              liquidity,
              amountAMinRaw,
              amountBMinRaw,
              address,
              deadline,
            ],
          });
        }

        const finalData = concatHex([
          rawCalldata,
          BUILDER_DATA_SUFFIX,
        ]);

        return await sendTransactionAsync({
          to: routerAddress,
          data: finalData,
        });
      } catch (error) {
        throw error instanceof Error
          ? error
          : new Error("Failed to remove liquidity.");
      } finally {
        setIsPreparing(false);
      }
    },
    [address, routerAddress, sendTransactionAsync]
  );

  const error = useMemo(() => {
    return writeError ?? receiptError ?? null;
  }, [writeError, receiptError]);

  return {
    removeLiquidity,
    txHash,
    isPreparing,
    isWriting,
    isConfirming,
    isLoading: isPreparing || isWriting || isConfirming,
    isSuccess,
    error,
    refetchReceipt,
  };
}