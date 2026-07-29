"use client";

import { useMemo } from "react";
import { useAccount, useReadContracts } from "wagmi";
import {
  type Address,
  erc20Abi,
  formatUnits,
} from "viem";

export interface TokenConfig {
  address: Address;
  decimals: number;
  symbol?: string;
}

export interface TokenBalance {
  raw: bigint;
  formatted: string;
}

interface UseTokenBalancesParams {
  tokens: Array<TokenConfig | null | undefined>;
  userAddress?: Address;
}

const EMPTY_BALANCE: TokenBalance = {
  raw: 0n,
  formatted: "0",
};

export function useTokenBalances({
  tokens,
  userAddress,
}: UseTokenBalancesParams) {
  const { address } = useAccount();

  const wallet = userAddress ?? address;

  /* ==========================================================
      VALID TOKENS
  ========================================================== */

  const validTokens = useMemo(() => {
    return tokens.filter(
      (token): token is TokenConfig =>
        Boolean(
          token &&
            token.address &&
            token.decimals >= 0,
        ),
    );
  }, [tokens]);

  /* ==========================================================
      CONTRACTS
  ========================================================== */

  const contracts = useMemo(() => {
    if (!wallet) {
      return [];
    }

    return validTokens.map((token) => ({
      address: token.address,
      abi: erc20Abi,
      functionName: "balanceOf" as const,
      args: [wallet] as const,
    }));
  }, [wallet, validTokens]);

  /* ==========================================================
      MULTICALL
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
        !!wallet &&
        contracts.length > 0,

      staleTime: 5_000,

      gcTime: 30_000,

      refetchOnWindowFocus: true,
    },
  });

  /* ==========================================================
      BALANCE MAP
  ========================================================== */

  const balances = useMemo<
    Record<string, TokenBalance>
  >(() => {
    const map: Record<
      string,
      TokenBalance
    > = {};

    for (const token of validTokens) {
      map[token.address.toLowerCase()] = {
        raw: 0n,
        formatted: "0",
      };
    }

    if (!data) {
      return map;
    }

    validTokens.forEach(
      (token, index) => {
        const result = data[index];

        if (
          result?.status === "success" &&
          typeof result.result === "bigint"
        ) {
          map[token.address.toLowerCase()] = {
            raw: result.result,
            formatted: formatUnits(
              result.result,
              token.decimals,
            ),
          };
        }
      },
    );

    return map;
  }, [data, validTokens]);

  /* ==========================================================
      HELPERS
  ========================================================== */

  const getBalance = (
    token?: Address,
  ): TokenBalance => {
    if (!token) {
      return EMPTY_BALANCE;
    }

    return (
      balances[token.toLowerCase()] ??
      EMPTY_BALANCE
    );
  };

  const hasBalance = (
    token?: Address,
  ) => {
    return getBalance(token).raw > 0n;
  };

  const getFormattedBalance = (
    token?: Address,
  ) => {
    return getBalance(token).formatted;
  };

  /* ==========================================================
      RETURN
  ========================================================== */

  return {
    balances,

    getBalance,

    getFormattedBalance,

    hasBalance,

    isLoading,

    isError,

    refetch,
  };
}