"use client";

import { useMemo, useCallback } from "react";
import {
  keepPreviousData,
  useQuery,
} from "@tanstack/react-query";
import type { Address } from "viem";

import { fetchRealtimePool } from "../services/realtimePool";
import type {
  RealtimePoolData,
  RealtimePoolOptions,
} from "../types/realtime";

/* ============================================================
 * NETWORK MAP
 * ============================================================ */

export const NETWORK_MAP: Readonly<Record<number, string>> = {
  1: "ethereum",
  10: "optimism",
  56: "bsc",
  137: "polygon",
  250: "fantom",
  8453: "base",
  42161: "arbitrum",
  43114: "avalanche",
} as const;

/* ============================================================
 * Helpers
 * ============================================================ */

export function getDexNetwork(
  chainId?: number,
): string | undefined {
  if (!chainId) return undefined;

  return NETWORK_MAP[chainId];
}

export const realtimePoolQueryKey = (
  chainId?: number,
  pairAddress?: Address,
) =>
  [
    "realtime-pool",
    chainId ?? 0,
    pairAddress ?? "",
  ] as const;

/* ============================================================
 * Hook
 * ============================================================ */

export function useRealtimePool(
  chainId?: number,
  pairAddress?: Address,
  options?: RealtimePoolOptions,
) {
  const network = useMemo(
    () => getDexNetwork(chainId),
    [chainId],
  );

  const enabled = useMemo(
    () =>
      Boolean(
        network &&
          pairAddress &&
          (options?.enabled ?? true),
      ),
    [network, pairAddress, options?.enabled],
  );

  const refreshInterval =
    options?.refreshInterval ?? 10000;

 const query = useQuery<RealtimePoolData | null, Error>({
    queryKey: realtimePoolQueryKey(
      chainId,
      pairAddress,
    ),

    enabled,

    queryFn: async () => {
      if (!network || !pairAddress) {
        return null;
      }

      return fetchRealtimePool(
        network,
        pairAddress,
      );
    },

    placeholderData: keepPreviousData,

    initialData:
      options?.initialData ?? undefined,

    staleTime: Math.max(
      refreshInterval - 1000,
      0,
    ),

    gcTime: 1000 * 60 * 30,

    refetchInterval:
      options?.polling === false
        ? false
        : refreshInterval,

    refetchIntervalInBackground: true,

    refetchOnReconnect: true,

    refetchOnWindowFocus: true,

   retry: 2,

  retryDelay: (attempt) =>
  Math.min(1000 * attempt, 5000),
  });

  const refetch = useCallback(
    () => query.refetch(),
    [query],
  );

  return {
    /* data */

    data: query.data ?? null,

    network,

    enabled,

    queryKey: realtimePoolQueryKey(
      chainId,
      pairAddress,
    ),

    /* state */

    status: query.status,

    fetchStatus: query.fetchStatus,

    isLoading: query.isLoading,

    isFetching: query.isFetching,

    isPending: query.isPending,

    isSuccess: query.isSuccess,

    isError: query.isError,

    isRefetching: query.isRefetching,

    /* error */

    error:
      query.error instanceof Error
        ? query.error
        : null,

    /* timestamps */

    updatedAt: query.dataUpdatedAt,

    /* actions */

    refetch,
  };
}