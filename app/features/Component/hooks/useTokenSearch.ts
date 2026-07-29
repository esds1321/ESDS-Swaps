"use client";

import {
  useMemo,
} from "react";

import {
  isAddress,
} from "viem";

import {
  TokenInfo,
} from "@/app/types/token";

import {
  useCustomTokenStore,
} from "@/app/store/custom-token-store";

interface Props {
  search: string;
  tokens: TokenInfo[];
}

interface TokenSearchResult {
  tokens: TokenInfo[];
  isAddressSearch: boolean;
  address: `0x${string}` | null;
}

export function useTokenSearch({
  search,
  tokens,
}: Props): TokenSearchResult {

  const {
    tokens: customTokens,
  } = useCustomTokenStore();

  return useMemo(() => {

    const query = search.trim().toLowerCase();

    // Gabungkan token tanpa duplikat
    const allTokens = [
      ...tokens,
      ...customTokens.filter(
        (custom) =>
          !tokens.some(
            (base) =>
              base.chainId === custom.chainId &&
              base.address.toLowerCase() ===
                custom.address.toLowerCase()
          )
      ),
    ];

    // =============================
    // Search by contract address
    // =============================
    if (isAddress(search)) {

      const address =
        search.toLowerCase() as `0x${string}`;

      return {
        tokens: allTokens.filter(
          (token) =>
            token.address.toLowerCase() === address
        ),
        isAddressSearch: true,
        address,
      };
    }

    // =============================
    // Empty search
    // =============================
    if (!query) {
      return {
        tokens: allTokens,
        isAddressSearch: false,
        address: null,
      };
    }

    // =============================
    // Search by symbol / name
    // =============================
    return {
      tokens: allTokens.filter((token) => {

        const symbol =
          token.symbol.toLowerCase();

        const name =
          token.name?.toLowerCase() ?? "";

        return (
          symbol.includes(query) ||
          name.includes(query)
        );
      }),

      isAddressSearch: false,
      address: null,
    };

  }, [
    search,
    tokens,
    customTokens,
  ]);
}