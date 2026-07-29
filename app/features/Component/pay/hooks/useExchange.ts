"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { exchangeService } from "../services/exchange.service";

import type {
  ExchangeQuote,
} from "../types/exchange";

const INITIAL_QUOTE: ExchangeQuote = {
  fiatAmount: 0,

  fiatCurrency: "IDR",

  cryptoAmount: 0,

  cryptoSymbol: "USDT",

  network: "Base",

  exchangeRate: 0,

  networkFee: 0,

  serviceFee: 0,

  totalCrypto: 0,

  slippage: 0,
};

export function useExchange() {
  const [amount, setAmount] =
    useState(50000);

  const [fiatCurrency, setFiatCurrency] =
    useState("IDR");

  const [cryptoSymbol, setCryptoSymbol] =
    useState("USDT");

  const [network, setNetwork] =
    useState("Base");

  const [quote, setQuote] =
    useState<ExchangeQuote>(
      INITIAL_QUOTE,
    );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(
      null,
    );

  const refreshQuote =
    useCallback(async () => {
      try {
        setLoading(true);

        setError(null);

        const data =
          await exchangeService.quote(
            amount,
            fiatCurrency,
            cryptoSymbol,
            network,
          );

        setQuote(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load exchange quote.",
        );
      } finally {
        setLoading(false);
      }
    }, [
      amount,
      fiatCurrency,
      cryptoSymbol,
      network,
    ]);

  useEffect(() => {
    refreshQuote();
  }, [refreshQuote]);

  const formatCrypto =
    useCallback(
      (
        decimals = 6,
      ) =>
        `${quote.cryptoAmount.toFixed(
          decimals,
        )} ${
          quote.cryptoSymbol
        }`,
      [quote],
    );

  const formatFiat =
    useCallback(
      () =>
        new Intl.NumberFormat(
          "id-ID",
          {
            style: "currency",

            currency:
              quote.fiatCurrency,

            maximumFractionDigits: 0,
          },
        ).format(
          quote.fiatAmount,
        ),
      [quote],
    );

  const totalFee =
    useMemo(
      () =>
        quote.networkFee +
        quote.serviceFee,
      [quote],
    );

  return {
    quote,

    amount,

    fiatCurrency,

    cryptoSymbol,

    network,

    loading,

    error,

    totalFee,

    setAmount,

    setFiatCurrency,

    setCryptoSymbol,

    setNetwork,

    refreshQuote,

    formatCrypto,

    formatFiat,
  };
}