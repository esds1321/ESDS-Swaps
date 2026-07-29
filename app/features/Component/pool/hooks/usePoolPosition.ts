"use client";

import { useMemo } from "react";

import {
  useAccount,
  useReadContracts,
} from "wagmi";

import {
  formatUnits,
  type Address,
} from "viem";

import {
  PAIR_ABI,
} from "../services/pool/pair.abi";

export interface UsePoolPositionParams {
  pairAddress?: Address;

  token0Decimals?: number;

  token1Decimals?: number;
}

export interface PoolPositionData {
  hasPosition: boolean;

  lpBalanceRaw: bigint;

  lpBalanceFormatted: string;

  sharePercent: number;

  token0AmountRaw: bigint;

  token1AmountRaw: bigint;

  token0AmountFormatted: string;

  token1AmountFormatted: string;
}

export function usePoolPosition({
  pairAddress,
  token0Decimals = 18,
  token1Decimals = 18,
}: UsePoolPositionParams) {
  const { address } = useAccount();

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useReadContracts({
    contracts:
      pairAddress && address
        ? [
            {
              address: pairAddress,
              abi: PAIR_ABI,
              functionName: "balanceOf",
              args: [address],
            },
            {
              address: pairAddress,
              abi: PAIR_ABI,
              functionName: "totalSupply",
            },
            {
              address: pairAddress,
              abi: PAIR_ABI,
              functionName: "getReserves",
            },
          ]
        : [],

    query: {
      enabled:
        !!pairAddress &&
        !!address,

      refetchInterval: 15000,
    },
  });

  const positionData =
    useMemo<PoolPositionData | null>(() => {
      if (!data) return null;

      const lpBalance =
        data[0]?.result;

      const totalSupply =
        data[1]?.result;

      const reserves =
        data[2]?.result;

      if (
        lpBalance === undefined ||
        totalSupply === undefined ||
        !reserves
      ) {
        return null;
      }

      const reserve0 = reserves[0];
      const reserve1 = reserves[1];

      if (
        lpBalance === 0n ||
        totalSupply === 0n
      ) {
        return {
          hasPosition: false,

          lpBalanceRaw: 0n,

          lpBalanceFormatted: "0",

          sharePercent: 0,

          token0AmountRaw: 0n,

          token1AmountRaw: 0n,

          token0AmountFormatted: "0",

          token1AmountFormatted: "0",
        };
      }

      const sharePercent =
        Number(
          (lpBalance * 10000n) /
            totalSupply
        ) / 100;

      const token0Amount =
        (reserve0 * lpBalance) /
        totalSupply;

      const token1Amount =
        (reserve1 * lpBalance) /
        totalSupply;

      return {
        hasPosition: true,

        lpBalanceRaw: lpBalance,

        lpBalanceFormatted:
          formatUnits(lpBalance, 18),

        sharePercent,

        token0AmountRaw:
          token0Amount,

        token1AmountRaw:
          token1Amount,

        token0AmountFormatted:
          formatUnits(
            token0Amount,
            token0Decimals
          ),

        token1AmountFormatted:
          formatUnits(
            token1Amount,
            token1Decimals
          ),
      };
    }, [
      data,
      token0Decimals,
      token1Decimals,
    ]);

  return {
    positionData,

    isLoading,

    isError,

    refetch,
  };
}