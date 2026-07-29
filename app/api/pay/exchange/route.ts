import { NextRequest, NextResponse } from "next/server";

import type {
  ExchangeRate,
  ExchangeQuote,
  ConvertCurrencyRequest,
  ConvertCurrencyResponse,
} from "@/app/features/Component/pay/types/exchange";

const TOKEN_PRICES: Record<
  string,
  number
> = {
  USDT: 1,

  USDC: 1,

  ETH: 3850,

  BTC: 118500,
};

const FIAT_RATES: Record<
  string,
  number
> = {
  USD: 1,

  IDR: 16230,
};

export async function GET(
  request: NextRequest,
) {
  const { searchParams } =
    new URL(request.url);

  const baseCurrency =
    searchParams.get(
      "baseCurrency",
    );

  const quoteCurrency =
    searchParams.get(
      "quoteCurrency",
    );

  if (
    !baseCurrency ||
    !quoteCurrency
  ) {
    return NextResponse.json(
      {
        success: false,

        message:
          "baseCurrency and quoteCurrency are required.",
      },
      {
        status: 400,
      },
    );
  }

  const rate: ExchangeRate = {
    baseCurrency,

    quoteCurrency,

    rate:
      TOKEN_PRICES[
        quoteCurrency
      ] ??
      FIAT_RATES[
        quoteCurrency
      ] ??
      1,

    provider:
      "Mock Exchange",

    updatedAt:
      new Date().toISOString(),
  };

  return NextResponse.json(
    rate,
  );
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as ConvertCurrencyRequest;

    const tokenPrice =
      TOKEN_PRICES[
        body.to
      ] ?? 1;

    const fiatRate =
      FIAT_RATES[
        body.from
      ] ?? 1;

    const usd =
      body.amount /
      fiatRate;

    const converted =
      usd / tokenPrice;

    const response: ConvertCurrencyResponse =
      {
        success: true,

        amount:
          body.amount,

        from: body.from,

        to: body.to,

        rate:
          tokenPrice,

        convertedAmount:
          converted,

        updatedAt:
          new Date().toISOString(),
      };

    return NextResponse.json(
      response,
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,

        message:
          error instanceof Error
            ? error.message
            : "Internal server error",
      },
      {
        status: 500,
      },
    );
  }
}