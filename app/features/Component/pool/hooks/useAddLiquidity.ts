"use client";

import { useMemo, useState } from "react";
import {
  useAccount,
  useSendTransaction,
  useWaitForTransactionReceipt,
} from "wagmi";

import {
  Address,
  concatHex,
  encodeFunctionData,
  parseUnits,
} from "viem";

import { BUILDER_DATA_SUFFIX } from "@/app/configs/builderCode";

/* ============================================================
   ROUTER ABI
============================================================ */

const ROUTER_ABI = [
  {
    type: "function",
    name: "addLiquidity",
    stateMutability: "nonpayable",
    inputs: [
      { name: "tokenA", type: "address" },
      { name: "tokenB", type: "address" },
      { name: "amountADesired", type: "uint256" },
      { name: "amountBDesired", type: "uint256" },
      { name: "amountAMin", type: "uint256" },
      { name: "amountBMin", type: "uint256" },
      { name: "to", type: "address" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [
      { name: "amountA", type: "uint256" },
      { name: "amountB", type: "uint256" },
      { name: "liquidity", type: "uint256" },
    ],
  },
] as const;

/* ============================================================
   TYPES
============================================================ */

interface UseAddLiquidityParams {
  routerAddress: Address;
}

export interface AddLiquidityArgs {
  tokenA: Address;
  tokenB: Address;

  tokenADecimals: number;
  tokenBDecimals: number;

  amountA: string;
  amountB: string;

  slippagePercent?: number;

  deadlineMinutes?: number;
}

/* ============================================================
   HOOK
============================================================ */

export function useAddLiquidity({
  routerAddress,
}: UseAddLiquidityParams) {
  const { address } = useAccount();

  const [isPreparing, setPreparing] = useState(false);

  const {
    sendTransactionAsync,
    data: hash,
    error: writeError,
    isPending: isWalletPending,
  } = useSendTransaction();

  const {
    isPending: isConfirming,
    isSuccess,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const addLiquidity = async ({
    tokenA,
    tokenB,
    tokenADecimals,
    tokenBDecimals,
    amountA,
    amountB,
    slippagePercent = 0.5,
    deadlineMinutes = 20,
  }: AddLiquidityArgs) => {
    if (!address) {
      throw new Error("Wallet not connected");
    }

    if (!routerAddress) {
      throw new Error("Router address missing");
    }

    if (!amountA || !amountB) {
      throw new Error("Amount is required");
    }

    setPreparing(true);

    try {
      const parsedAmountA = parseUnits(
        amountA,
        tokenADecimals
      );

      const parsedAmountB = parseUnits(
        amountB,
        tokenBDecimals
      );

      if (
        parsedAmountA <= 0n ||
        parsedAmountB <= 0n
      ) {
        throw new Error("Invalid amount");
      }

      const bps = Math.floor(slippagePercent * 100);

      const multiplier = BigInt(10000 - bps);

      const amountAMin =
        (parsedAmountA * multiplier) / 10000n;

      const amountBMin =
        (parsedAmountB * multiplier) / 10000n;

      const deadline =
        BigInt(
          Math.floor(Date.now() / 1000) +
            deadlineMinutes * 60
        );

      const rawCalldata = encodeFunctionData({
        abi: ROUTER_ABI,
        functionName: "addLiquidity",
        args: [
          tokenA,
          tokenB,
          parsedAmountA,
          parsedAmountB,
          amountAMin,
          amountBMin,
          address,
          deadline,
        ],
      });

      const finalData = concatHex([
        rawCalldata,
        BUILDER_DATA_SUFFIX,
      ]);

      return await sendTransactionAsync({
        to: routerAddress,
        data: finalData,
      });
    } finally {
      setPreparing(false);
    }
  };

  const error = useMemo(() => {
    return writeError ?? receiptError ?? null;
  }, [writeError, receiptError]);

  return {
    addLiquidity,

    txHash: hash,

    isPreparing,

    isWalletPending,

    isConfirming,

    isSuccess,

    isLoading:
      isPreparing ||
      isWalletPending ||
      isConfirming,

    error,
  };
}