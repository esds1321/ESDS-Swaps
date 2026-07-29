"use client";

import { useEffect } from "react";

import { useTokens } from "@/app/features/Component/hooks/useTokens";

import { useChainStore } from "@/app/store/chain-store";
import { useTokenStore } from "@/app/store/token-store";

import { TokenInfo } from "@/app/types/token";

import {
  findTokenBySymbol,
  getDefaultToken,
  isSameToken,
} from "@/app/utills/token";

export function useTokenSync() {
  const {
    fromChain,
    toChain,
  } = useChainStore();

  const {
    fromToken,
    toToken,
    setFromToken,
    setToToken,
  } = useTokenStore();

  const {
    data: fromTokens = [],
    isLoading: loadingFrom,
  } = useTokens(fromChain.id);

  const {
    data: toTokens = [],
    isLoading: loadingTo,
  } = useTokens(toChain.id);


  console.log("SYNC FROM");
console.log("Current", fromToken);
console.log("Available", fromTokens.length);

const nextToken = findTokenBySymbol(
    fromTokens,
    fromToken.symbol
);

console.log("Found", nextToken);

  /**
   * Sync FROM token
   */
  useEffect(() => {
    if (loadingFrom) return;

    if (!Array.isArray(fromTokens) || fromTokens.length === 0) {
      return;
    }

    let nextToken: TokenInfo | undefined;

    if (fromToken) {
      nextToken = findTokenBySymbol(
        fromTokens,
        fromToken.symbol
      );
    }

    nextToken ??= getDefaultToken(fromTokens);

    if (!nextToken) return;

    if (!isSameToken(fromToken, nextToken)) {
      setFromToken(nextToken);
    }
  }, [
    fromChain.id,
    fromTokens,
    loadingFrom,
    fromToken,
    setFromToken,
  ]);

  /**
   * Sync TO token
   */
  useEffect(() => {
    if (loadingTo) return;

    if (!Array.isArray(toTokens) || toTokens.length === 0) {
      return;
    }

    let nextToken: TokenInfo | undefined;

    if (toToken) {
      nextToken = findTokenBySymbol(
        toTokens,
        toToken.symbol
      );
    }

    nextToken ??= getDefaultToken(toTokens);

    if (!nextToken) return;

    if (!isSameToken(toToken, nextToken)) {
      setToToken(nextToken);
    }
  }, [
    toChain.id,
    toTokens,
    loadingTo,
    toToken,
    setToToken,
  ]);
}