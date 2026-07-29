"use client";

import { useMemo } from "react";

import {
  useAccount,
  useReadContracts,
} from "wagmi";

import {
  Address,
  erc20Abi,
  formatUnits,
} from "viem";

import { usePoolStore } from "../stores/pool-store";

export interface WalletLiquidityPosition {
  pairAddress: Address;
  lpBalanceRaw: bigint;
  lpBalanceFormatted: string;
}

interface UseWalletLiquidityParams {
  pairAddresses?: Address[];
}

export function useWalletLiquidity({
  pairAddresses = [],
}: UseWalletLiquidityParams = {}) {
  const {
    address,
    chain,
    isConnected,
  } = useAccount();

  const selectedPool = usePoolStore(
    (state) => state.selectedPool,
  );

  /* ==========================================================
      BUILD MULTICALL
  ========================================================== */

  const contracts = useMemo(() => {
    if (!address || pairAddresses.length === 0) {
      return [];
    }

    return pairAddresses.map((pair) => ({
      address: pair,
      abi: erc20Abi,
      functionName: "balanceOf" as const,
      args: [address] as const,
    }));
  }, [
    address,
    pairAddresses,
  ]);

  /* ==========================================================
      READ LP BALANCES
  ========================================================== */

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useReadContracts({
    contracts,

    query: {
      enabled:
        !!address &&
        contracts.length > 0,

      staleTime: 5_000,

      refetchOnWindowFocus: true,
    },
  });

  /* ==========================================================
      ACTIVE POSITIONS
  ========================================================== */

  const activePositions =
    useMemo<WalletLiquidityPosition[]>(() => {
      if (!data) {
        return [];
      }

      const positions: WalletLiquidityPosition[] =
        [];

      data.forEach((item, index) => {
        if (
          item.status === "success" &&
          typeof item.result === "bigint" &&
          item.result > 0n
        ) {
          positions.push({
            pairAddress:
              pairAddresses[index],

            lpBalanceRaw:
              item.result,

            lpBalanceFormatted:
              formatUnits(
                item.result,
                18,
              ),
          });
        }
      });

      return positions;
    }, [
      data,
      pairAddresses,
    ]);

  /* ==========================================================
      TOTAL LP
  ========================================================== */

  const totalLiquidity =
    useMemo(() => {
      return activePositions.reduce(
        (total, item) =>
          total + item.lpBalanceRaw,
        0n,
      );
    }, [activePositions]);

  /* ==========================================================
      HELPERS
  ========================================================== */

  const hasPositions =
    activePositions.length > 0;

  /* ==========================================================
      NETWORK VALIDATION

      Wallet harus berada pada chain
      yang sama dengan pool yang dipilih.
  ========================================================== */

  const wrongNetwork =
    Boolean(
      selectedPool &&
        isConnected &&
        chain &&
        Number(chain.id) !==
          Number(selectedPool.chainId),
    );

  /* ==========================================================
      RETURN
  ========================================================== */

  return {
    /**
     * Wallet
     */
    connected: isConnected,

    wallet: address,

    chain,

    /**
     * Selected Pool
     */
    selectedPool,

    /**
     * Network
     */
    wrongNetwork,

    /**
     * LP Positions
     */
    activePositions,

    hasPositions,

    totalLiquidity,

    /**
     * Loading
     */
    isLoading,

    isError,

    /**
     * Refresh
     */
    refetch,
  };
}