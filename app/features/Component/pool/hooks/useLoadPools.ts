import { useCallback, useEffect, useRef } from "react";
import {
  createPublicClient,
  fallback,
  http,
} from "viem";

import type { PoolItem } from "../types/pool";

import { usePoolStore } from "../stores/pool-store";
import { PoolLoaderService } from "../services/poolLoader";

import {
  getRouterConfig,
  getSupportedChains,
} from "../config/router-config";

import { getSupportedPairs } from "../config/supported-pairs";

interface UseLoadPoolsOptions {
  refreshInterval?: number;
  enabled?: boolean;
}

export function useLoadPools({
  refreshInterval = 30000,
  enabled = true,
}: UseLoadPoolsOptions = {}) {
  const loadingRef = useRef(false);

  const initialized = usePoolStore(
    (state) => state.initialized,
  );

  const loading = usePoolStore(
    (state) => state.loading,
  );

  const selectedChain = usePoolStore(
    (state) => state.selectedChain,
  );

  const setPools = usePoolStore(
    (state) => state.setPools,
  );

  const refreshPools = usePoolStore(
    (state) => state.refreshPools,
  );

  const setLoading = usePoolStore(
    (state) => state.setLoading,
  );

  const setError = usePoolStore(
    (state) => state.setError,
  );

  /* ==========================================================
     LOAD POOLS
  ========================================================== */

  const loadPools = useCallback(
    async (force = false) => {
      if (!enabled) return;

      if (loadingRef.current) return;

      loadingRef.current = true;

      try {
        setLoading(true);
        setError(null);

        const chains =
          selectedChain === null
            ? getSupportedChains()
            : [selectedChain];

        const results = await Promise.all(
          chains.map(async (chainId) => {
            try {
              const config =
                getRouterConfig(chainId);

              if (!config) {
                return [] as PoolItem[];
              }

              const supportedPairs =
                getSupportedPairs(chainId);

              if (!supportedPairs.length) {
                return [] as PoolItem[];
              }

              const publicClient =
                createPublicClient({
                  chain: config.viemChain,
                  transport: fallback(
                    config.rpc.map((url) =>
                      http(url, {
                        retryCount: 2,
                        retryDelay: 300,
                      }),
                    ),
                  ),
                });

              return await PoolLoaderService.loadPools({
                publicClient,
                factoryAddress: config.factory,
                supportedPairs,
                dex: config.dex,
                chainId,
              });
            } catch (error) {
              console.error(
                `[Chain ${chainId}]`,
                error,
              );

              return [] as PoolItem[];
            }
          }),
        );

        /* ======================================================
           FLATTEN
        ====================================================== */

        const merged = results.flat();

        /* ======================================================
           REMOVE DUPLICATE POOLS
        ====================================================== */

        const uniquePools = [
          ...new Map(
            merged.map((pool) => [
              pool.poolAddress.toLowerCase(),
              pool,
            ]),
          ).values(),
        ];

        /* ======================================================
           UPDATE STORE ONCE
        ====================================================== */

        if (force) {
          refreshPools(uniquePools);
        } else {
          setPools(uniquePools);
        }
      } catch (error) {
        console.error(
          "[useLoadPools]",
          error,
        );

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load pools",
        );
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    },
    [
      enabled,
      selectedChain,
      refreshPools,
      setPools,
      setLoading,
      setError,
    ],
  );

  /* ==========================================================
     FIRST LOAD
  ========================================================== */

  useEffect(() => {
    if (!enabled) return;

    if (!initialized) {
      void loadPools(false);
    }
  }, [
    enabled,
    initialized,
    loadPools,
  ]);

  /* ==========================================================
     RELOAD CHAIN
  ========================================================== */

  useEffect(() => {
    if (!enabled) return;

    void loadPools(true);
  }, [
    enabled,
    selectedChain,
    loadPools,
  ]);

  /* ==========================================================
     AUTO REFRESH
  ========================================================== */

  useEffect(() => {
    if (!enabled) return;

    if (refreshInterval <= 0) return;

    const timer = window.setInterval(() => {
      void loadPools(true);
    }, refreshInterval);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    enabled,
    refreshInterval,
    loadPools,
  ]);

  /* ==========================================================
     RETURN
  ========================================================== */

  return {
    loading,
    initialized,
    loadPools,
    reload: () => loadPools(true),
  };
}