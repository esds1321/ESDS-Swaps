"use client";

import { useMemo } from "react";

import {
  useReadContract,
  useReadContracts,
} from "wagmi";

import type { Address } from "viem";

import {
  FACTORY_ABI,
} from "../services/pool/factory.abi";

import {
  PAIR_ABI,
} from "../services/pool/pair.abi";

/* ============================================================
    Pair Address
============================================================ */

interface UsePairAddressParams {
  factoryAddress?: Address;

  tokenA?: Address;

  tokenB?: Address;
}

const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000" as Address;

export function usePairAddress({
  factoryAddress,
  tokenA,
  tokenB,
}: UsePairAddressParams) {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useReadContract({
    address: factoryAddress,
    abi: FACTORY_ABI,
    functionName: "getPair",

    args:
      tokenA && tokenB
        ? [tokenA, tokenB]
        : undefined,

    query: {
      enabled:
        !!factoryAddress &&
        !!tokenA &&
        !!tokenB,
    },
  });

  const pairAddress = useMemo(() => {
    if (!data) return undefined;

    if (data === ZERO_ADDRESS) {
      return undefined;
    }

    return data as Address;
  }, [data]);

  return {
    pairAddress,

    isPoolExists:
      !!pairAddress,

    isLoading,

    isError,

    refetch,
  };
}

/* ============================================================
    Pool Data
============================================================ */

export interface PoolData {
  reserve0: bigint;

  reserve1: bigint;

  token0Address: Address;

  token1Address: Address;

  totalSupply: bigint;

  lastUpdated: number;

  isEmpty: boolean;
}

export function usePool(
  pairAddress?: Address
) {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useReadContracts({
    contracts: pairAddress
      ? [
          {
            address: pairAddress,
            abi: PAIR_ABI,
            functionName:
              "getReserves",
          },
          {
            address: pairAddress,
            abi: PAIR_ABI,
            functionName:
              "token0",
          },
          {
            address: pairAddress,
            abi: PAIR_ABI,
            functionName:
              "token1",
          },
          {
            address: pairAddress,
            abi: PAIR_ABI,
            functionName:
              "totalSupply",
          },
        ]
      : [],

    query: {
      enabled: !!pairAddress,

      refetchInterval: 15000,
    },
  });

  const poolData =
    useMemo<PoolData | null>(() => {
      if (!data) return null;

      const reserves =
        data[0]?.result;

      const token0 =
        data[1]?.result;

      const token1 =
        data[2]?.result;

      const totalSupply =
        data[3]?.result;

      if (
        !reserves ||
        !token0 ||
        !token1 ||
        totalSupply === undefined
      ) {
        return null;
      }

      return {
        reserve0: reserves[0],

        reserve1: reserves[1],

        lastUpdated: Number(
          reserves[2]
        ),

        token0Address:
          token0 as Address,

        token1Address:
          token1 as Address,

        totalSupply:
          totalSupply as bigint,

        isEmpty:
          reserves[0] === 0n &&
          reserves[1] === 0n,
      };
    }, [data]);

  return {
    poolData,

    isLoading,

    isError,

    refetch,
  };
}