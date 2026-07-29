"use client";

import { useEffect } from "react";

import { getTokenPrice } from "../services/prices";

import { useChainStore } from "@/app/store/chain-store";
import { useTokenStore } from "@/app/store/token-store";
import { usePriceStore } from "@/app/store/price-store";

export function useTokenPrice() {
  const { fromChain, toChain } =
    useChainStore();

  const { fromToken, toToken } =
    useTokenStore();

  const {
    setPrice,
    setLoading,
    setError,
    isExpired,
  } = usePriceStore();

  useEffect(() => {
    let cancelled = false;

    async function fetchToken(
      chainId: number,
      address: string
    ) {
      if (!address) return;

      if (!isExpired(chainId, address)) {
        return;
      }

      try {
        setLoading(
          chainId,
          address,
          true
        );

        const price =
          await getTokenPrice(
            chainId,
            address
          );

        if (cancelled) return;

        console.log(
          "[TOKEN PRICE]",
          price
        );

        setPrice(price);
        console.log("PRICE SAVED", price);
      } catch (err) {
        if (cancelled) return;

        console.error(
          "[Token Price]",
          err
        );

        setError(
          chainId,
          address,
          err instanceof Error
            ? err.message
            : "Unknown error"
        );
      } finally {
        if (!cancelled) {
          setLoading(
            chainId,
            address,
            false
          );
        }
      }
    }

    async function fetchPrices() {
      if (!fromToken || !toToken) {
        return;
      }

      await Promise.all([
        fetchToken(
          fromChain.id,
          fromToken.address
        ),

        fetchToken(
          toChain.id,
          toToken.address
        ),
      ]);
    }

    fetchPrices();

    const interval =
      setInterval(
        fetchPrices,
        30000
      );

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [
    fromChain.id,
    toChain.id,
    fromToken?.address,
    toToken?.address,
    setPrice,
    setLoading,
    setError,
  ]);
}