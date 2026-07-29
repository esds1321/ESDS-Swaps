"use client";

import { useMemo } from "react";

import {
  useAccount,
  useReadContract,
} from "wagmi";

import {
  Address,
  erc20Abi,
  formatUnits,
  parseUnits,
} from "viem";

interface UseLPAllowanceParams {
  tokenAddress?: Address;

  spenderAddress?: Address;

  decimals?: number;

  amountNeeded?: string;
}

export function useLPAllowance({
  tokenAddress,
  spenderAddress,
  decimals = 18,
  amountNeeded,
}: UseLPAllowanceParams) {
  const { address: owner } = useAccount();

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: "allowance",

    args:
      owner &&
      tokenAddress &&
      spenderAddress
        ? [owner, spenderAddress]
        : undefined,

    query: {
      enabled:
        !!owner &&
        !!tokenAddress &&
        !!spenderAddress,

      refetchOnWindowFocus: true,
    },
  });

  const rawAllowance = useMemo(
    () => (data ?? 0n) as bigint,
    [data]
  );

  const formattedAllowance =
    useMemo(() => {
      return formatUnits(
        rawAllowance,
        decimals
      );
    }, [rawAllowance, decimals]);

  const parsedNeeded =
    useMemo(() => {
      if (
        !amountNeeded ||
        Number(amountNeeded) <= 0
      ) {
        return 0n;
      }

      try {
        return parseUnits(
          amountNeeded,
          decimals
        );
      } catch {
        return 0n;
      }
    }, [amountNeeded, decimals]);

  const hasAllowance =
    useMemo(() => {
      if (!owner) return false;

      if (parsedNeeded === 0n) {
        return rawAllowance > 0n;
      }

      return rawAllowance >= parsedNeeded;
    }, [
      owner,
      rawAllowance,
      parsedNeeded,
    ]);

  return {
    rawAllowance,

    formattedAllowance,

    parsedNeeded,

    hasAllowance,

    hasSufficientAllowance:
      hasAllowance,

    needsApproval:
      !hasAllowance,

    isLoading,

    isError,

    refetch,
  };
}