"use client";

import type {
  ExchangeRate,
  ExchangeQuote,
  PriceFeed,
  ConvertCurrencyRequest,
  ConvertCurrencyResponse,
  ExchangeProvider,
} from "../types/exchange";

class ExchangeService {
  private readonly baseUrl =
    "/api/pay/exchange";

  async getRates(): Promise<
    ExchangeRate[]
  > {
    const res = await fetch(
      `${this.baseUrl}/rates`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch exchange rates.",
      );
    }

    return res.json();
  }

  async getPrices(): Promise<
    PriceFeed[]
  > {
    const res = await fetch(
      `${this.baseUrl}/prices`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch price feeds.",
      );
    }

    return res.json();
  }

  async quote(
    amount: number,
    fiatCurrency: string,
    cryptoSymbol: string,
    network: string,
  ): Promise<ExchangeQuote> {
    const res = await fetch(
      `${this.baseUrl}/quote`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          amount,

          fiatCurrency,

          cryptoSymbol,

          network,
        }),
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch exchange quote.",
      );
    }

    return res.json();
  }

  async convert(
    request: ConvertCurrencyRequest,
  ): Promise<ConvertCurrencyResponse> {
    const res = await fetch(
      `${this.baseUrl}/convert`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(
          request,
        ),
      },
    );

    if (!res.ok) {
      throw new Error(
        "Currency conversion failed.",
      );
    }

    return res.json();
  }

  async getProviders(): Promise<
    ExchangeProvider[]
  > {
    const res = await fetch(
      `${this.baseUrl}/providers`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch providers.",
      );
    }

    return res.json();
  }

  async refresh() {
    const res = await fetch(
      `${this.baseUrl}/refresh`,
      {
        method: "POST",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to refresh exchange rates.",
      );
    }

    return res.json();
  }
}

export const exchangeService =
  new ExchangeService();