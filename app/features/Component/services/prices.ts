import { deloraGet } from "./delora";

interface PriceItem {
  chainId: number;

  token: string;

  priceUSD: string;

  source?: string;

  updatedAt?: string;

  stale?: boolean;

  tier?: string;

  refreshing?: boolean;
}

interface PriceResponse {
  prices: PriceItem[];
}

export interface TokenPriceResult {
  symbol: string;

  address: string;

  chainId: number;

  price: number;

  updatedAt: number;
}

export async function getTokenPrice(
  chainId: number,
  token: string
): Promise<TokenPriceResult> {

  try {

    const response =
      await deloraGet<PriceResponse>(
        `/prices?chainId=${chainId}&token=${token}`
      );

    console.log("===== DELORA PRICE =====");

    console.dir(response, {
      depth: null,
    });

    console.log("========================");

    const item =
      response?.prices?.[0];

    if (!item) {

      return {
        symbol: "",

        address: token,

        chainId,

        price: 0,

        updatedAt: Date.now(),
      };

    }

    return {

      symbol: "",

      address: item.token,

      chainId: item.chainId,

      price: Number(
        item.priceUSD
      ),

      updatedAt: Date.now(),
    };

  } catch (err) {

    console.error(
      "[Price Error]",
      err
    );

    return {

      symbol: "",

      address: token,

      chainId,

      price: 0,

      updatedAt: Date.now(),
    };

  }

}