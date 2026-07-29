"use client";

import { useEffect } from "react";

import { useRealtimePools } from "./useRealtimePools";
import { usePoolStore } from "../stores/pool-store";

export function useSyncRealtimePools() {
  const pools = usePoolStore((s) => s.filteredPools);
  const setRealtimePools = usePoolStore(
    (s) => s.setRealtimePools,
  );

  const chainId =
    pools.length > 0
      ? pools[0].chainId
      : undefined;

  const pairAddresses = pools.map(
    (pool) => pool.poolAddress,
  );

  const { byAddress } = useRealtimePools(
    chainId,
    pairAddresses,
  );

  useEffect(() => {
    const data = Object.fromEntries(byAddress);

    setRealtimePools(data);
  }, [byAddress, setRealtimePools]);
}