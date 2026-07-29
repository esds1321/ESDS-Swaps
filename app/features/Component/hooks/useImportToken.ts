"use client";

import {
  useState,
} from "react";

import {
  usePublicClient,
} from "wagmi";

import {
  erc20Abi,
} from "viem";

import {
  TokenInfo,
} from "@/app/types/token";

import {
  useCustomTokenStore,
} from "@/app/store/custom-token-store";

export function useImportToken() {

  const publicClient = usePublicClient();

  const {
    addToken,
  } = useCustomTokenStore();

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState<string | null>(null);

  async function importToken({

    address,

    chainId,

  }: {

    address: string;

    chainId: number;

  }): Promise<TokenInfo> {

    if (!publicClient) {
      throw new Error("Public client unavailable");
    }

    try {

      setLoading(true);
      setError(null);

      const tokenAddress =
        address.toLowerCase() as `0x${string}`;

      const [
        name,
        symbol,
        decimals,
      ] = await Promise.all([

        publicClient.readContract({

          address: tokenAddress,

          abi: erc20Abi,

          functionName: "name",

        }),

        publicClient.readContract({

          address: tokenAddress,

          abi: erc20Abi,

          functionName: "symbol",

        }),

        publicClient.readContract({

          address: tokenAddress,

          abi: erc20Abi,

          functionName: "decimals",

        }),

      ]);

      const token: TokenInfo = {

        address: tokenAddress,

        chainId,

        name: String(name),

        symbol: String(symbol),

        decimals: Number(decimals),

        isNative: false,

      };

      addToken(token);

      return token;

    } catch (err) {

      const message =
        err instanceof Error
          ? err.message
          : "Failed to import token";

      setError(message);

      throw err;

    } finally {

      setLoading(false);

    }

  }

  return {

    importToken,

    loading,

    error,

  };

}