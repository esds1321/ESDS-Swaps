"use client";

import { useEffect, useMemo, useRef } from "react";

import { useRealtimePools } from "./useRealtimePools";
import { usePoolStore } from "../stores/pool-store";

/* ============================================================
   SYNC REALTIME -> ZUSTAND
============================================================ */

export function usePoolRealtimeSync() {
  const pools = usePoolStore((state) =>
    state.filteredPools.length
      ? state.filteredPools
      : state.pools,
  );

  const setRealtimePools = usePoolStore(
    (state) => state.setRealtimePools,
  );

  /* ============================================================
     BUILD QUERY
  ============================================================ */

  const pairAddresses = useMemo(
    () => pools.map((p) => p.poolAddress),
    [pools],
  );

  const chainId = pools[0]?.chainId;

  /* ============================================================
     FETCH
  ============================================================ */

  const realtime = useRealtimePools(
    chainId,
    pairAddresses,
    {
      enabled:
        chainId !== undefined &&
        pairAddresses.length > 0,

      refreshInterval: 10000,
    },
  );

  /* ============================================================
     PREVENT SAME STORE UPDATE
  ============================================================ */

  const lastSize = useRef(0);
  const lastUpdated = useRef(0);

  useEffect(() => {
    if (realtime.byAddress.size === 0) {
      return;
    }

    if (
      lastSize.current === realtime.byAddress.size &&
      lastUpdated.current === realtime.updatedAt
    ) {
      return;
    }

    lastSize.current = realtime.byAddress.size;
    lastUpdated.current = realtime.updatedAt;

    setRealtimePools(
      Object.fromEntries(realtime.byAddress),
    );
  }, [
    realtime.byAddress,
    realtime.updatedAt,
    setRealtimePools,
  ]);

  /* ============================================================
     RETURN
  ============================================================ */

  return {
    isLoading: realtime.isLoading,
    isFetching: realtime.isFetching,
    isError: realtime.isError,
    error: realtime.error,
    updatedAt: realtime.updatedAt,
    refetch: realtime.refetch,
  };
}