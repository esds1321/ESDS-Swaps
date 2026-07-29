"use client";

import { useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Address } from "viem";

import { fetchRealtimePools } from "../services/realtimePool";

import type {
  RealtimePoolData,
  RealtimePoolOptions,
} from "../types/realtime";

/* ============================================================
   NETWORK MAP
============================================================ */

const NETWORK_MAP: Record<number, string> = {
  1: "ethereum",
  10: "optimism",
  56: "bsc",
  137: "polygon",
  250: "fantom",
  8453: "base",
  42161: "arbitrum",
  43114: "avalanche",
};

function getNetwork(chainId?: number) {
  return chainId
    ? NETWORK_MAP[chainId]
    : undefined;
}

/* ============================================================
   QUERY KEY
============================================================ */

export function realtimePoolsQueryKey(
  chainId?: number,
  pairAddresses: Address[] = [],
) {
  return [
    "realtime-pools",
    chainId ?? 0,
    pairAddresses.join(","),
  ] as const;
}

/* ============================================================
   HOOK
============================================================ */

export function useRealtimePools(
  chainId?: number,
  pairAddresses: Address[] = [],
  options?: RealtimePoolOptions,
) {
  const network = getNetwork(chainId);

  const enabled =
    !!network &&
    pairAddresses.length > 0 &&
    (options?.enabled ?? true);

  const refreshInterval =
    options?.refreshInterval ?? 10000;

  const query = useQuery({
    queryKey: realtimePoolsQueryKey(
      chainId,
      pairAddresses,
    ),

    enabled,

    queryFn: () =>
      fetchRealtimePools(
        network!,
        pairAddresses,
      ),

    staleTime: refreshInterval,

    gcTime: 1000 * 60 * 30,

    refetchInterval:
      options?.polling === false
        ? false
        : refreshInterval,

    refetchIntervalInBackground: true,

    refetchOnWindowFocus: false,

    refetchOnReconnect: true,

    retry: 1,

    placeholderData: (previous) =>
      previous,

    structuralSharing: true,
  });

  /* ============================================================
     ADDRESS MAP
  ============================================================ */

  const byAddress = useMemo(() => {
    const map = new Map<
      string,
      RealtimePoolData
    >();

    for (const pool of query.data ?? []) {
      map.set(
        pool.pairAddress.toLowerCase(),
        pool,
      );
    }

    return map;
  }, [query.data]);

  /* ============================================================
     GET POOL
  ============================================================ */

  const getPool = useCallback(
    (
      address?: Address,
    ): RealtimePoolData | null => {
      if (!address) {
        return null;
      }

      return (
        byAddress.get(
          address.toLowerCase(),
        ) ?? null
      );
    },
    [byAddress],
  );

  /* ============================================================
     RETURN
  ============================================================ */

  return {
    pools: query.data ?? [],

    byAddress,

    getPool,

    network,

    enabled,

    isLoading: query.isLoading,

    isFetching: query.isFetching,

    isSuccess: query.isSuccess,

    isError: query.isError,

    error: query.error ?? null,

    updatedAt: query.dataUpdatedAt,

    refetch: query.refetch,
  };
}