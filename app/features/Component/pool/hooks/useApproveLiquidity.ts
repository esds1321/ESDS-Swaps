"use client";

import { useMemo, useState } from "react";

import {
  useAccount,
  usePublicClient,
  useReadContract,
  useWriteContract,
} from "wagmi";

import {
  Address,
  Hash,
  erc20Abi,
  maxUint256,
  parseUnits,
} from "viem";

import {
  parseTransactionError,
} from "../services/liquidityTransaction";

interface UseApproveLiquidityParams {
  token: Address;
  spender: Address;
  decimals?: number;
  amount?: string;
  isNative?: boolean;
}

const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000" as Address;

export function useApproveLiquidity({
  token,
  spender,
  decimals = 18,
  amount = "0",
  isNative = false,
}: UseApproveLiquidityParams) {
  const { address } = useAccount();

  const publicClient = usePublicClient();

  const [isApproving, setIsApproving] =
    useState(false);

  /* ============================================================
   * PARSE AMOUNT
   * ========================================================== */

  const parsedAmount = useMemo(() => {
    try {
      if (!amount.trim()) {
        return 0n;
      }

      return parseUnits(
        amount,
        decimals,
      );
    } catch {
      return 0n;
    }
  }, [
    amount,
    decimals,
  ]);

  /* ============================================================
   * READ ALLOWANCE
   * ========================================================== */

  const {
    data: allowance,
    refetch,
    isLoading: isReadingAllowance,
    error: allowanceError,
  } = useReadContract({
    address: token,
    abi: erc20Abi,
    functionName: "allowance",
    args:
      address && spender
        ? [address, spender]
        : undefined,
    query: {
      enabled:
        !!address &&
        !isNative &&
        spender !== ZERO_ADDRESS,
    },
  });

  /* ============================================================
   * APPROVED
   * ========================================================== */

  const approved = useMemo(() => {
    if (isNative) {
      return true;
    }

    return (
      (allowance ?? 0n) >=
      parsedAmount
    );
  }, [
    allowance,
    parsedAmount,
    isNative,
  ]);

  /* ============================================================
   * WRITE
   * ========================================================== */

  const {
    writeContractAsync,
    error: writeError,
  } = useWriteContract();

  async function approve(
    approveMax = true,
  ): Promise<Hash | undefined> {
    if (isNative) {
      return;
    }

    if (!address) {
      throw new Error(
        "Wallet not connected.",
      );
    }

    if (!publicClient) {
      throw new Error(
        "Public client unavailable.",
      );
    }

    if (
      spender === ZERO_ADDRESS
    ) {
      throw new Error(
        "Invalid spender.",
      );
    }

    if (
      !approveMax &&
      parsedAmount <= 0n
    ) {
      throw new Error(
        "Invalid approval amount.",
      );
    }

    try {
      setIsApproving(true);

      const hash =
        await writeContractAsync({
          address: token,
          abi: erc20Abi,
          functionName: "approve",
          args: [
            spender,
            approveMax
              ? maxUint256
              : parsedAmount,
          ],
        });

      await publicClient.waitForTransactionReceipt(
        {
          hash,
          confirmations: 1,
        },
      );

      await refetch();

      return hash;
    } catch (error) {
      throw new Error(
        parseTransactionError(
          error,
        ),
      );
    } finally {
      setIsApproving(false);
    }
  }

  return {
    approve,

    approved,

    allowance,

    parsedAmount,

    loading:
      isApproving ||
      isReadingAllowance,

    isApproving,

    refetchAllowance:
      refetch,

    error:
      writeError ??
      allowanceError ??
      null,
  };
}