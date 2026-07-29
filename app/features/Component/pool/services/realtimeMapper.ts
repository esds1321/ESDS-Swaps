import type {
  DexScreenerPair,
  RealtimePoolData,
} from "../types/realtime";

import { calculateFeeAPR } from "./realtimeAPR";

/* ============================================================
   HELPERS
============================================================ */

const toNumber = (value: unknown): number =>
  Number(value ?? 0);

/* ============================================================
   MAPPER
============================================================ */

export function mapDexPair(
  pair: DexScreenerPair,
): RealtimePoolData {
  const liquidity = toNumber(pair.liquidity?.usd);

  const volume = pair.volume;
  const txns = pair.txns;
  const priceChange = pair.priceChange;

  const volume5m = toNumber(volume?.m5);
  const volume1h = toNumber(volume?.h1);
  const volume6h = toNumber(volume?.h6);
  const volume24h = toNumber(volume?.h24);

  const reserve0 = toNumber(pair.liquidity?.base);
  const reserve1 = toNumber(pair.liquidity?.quote);

  const priceUsd = toNumber(pair.priceUsd);

  const feeApr = calculateFeeAPR(
    volume24h,
    liquidity,
  );

  const now = Date.now();

  return {
    pairAddress:
      pair.pairAddress as `0x${string}`,

    chainId: 0,

    dex: pair.dexId,

    token0: {
      address:
        pair.baseToken.address as `0x${string}`,
      symbol: pair.baseToken.symbol,
      name: pair.baseToken.name,
      decimals: 18,
      priceUsd,
    },

    token1: {
      address:
        pair.quoteToken.address as `0x${string}`,
      symbol: pair.quoteToken.symbol,
      name: pair.quoteToken.name,
      decimals: 18,
      priceUsd: 1,
    },

    reserve0: 0n,
    reserve1: 0n,

    reserve0Formatted: reserve0,
    reserve1Formatted: reserve1,

    totalSupply: 0n,

    lpPriceUsd: 0,

    tvlUsd: liquidity,
    liquidityUsd: liquidity,

    volume5m,
    volume1h,
    volume6h,
    volume24h,

    tx5m: {
      buys: txns?.m5?.buys ?? 0,
      sells: txns?.m5?.sells ?? 0,
    },

    tx1h: {
      buys: txns?.h1?.buys ?? 0,
      sells: txns?.h1?.sells ?? 0,
    },

    tx24h: {
      buys: txns?.h24?.buys ?? 0,
      sells: txns?.h24?.sells ?? 0,
    },

    priceChange5m: toNumber(
      priceChange?.m5,
    ),

    priceChange1h: toNumber(
      priceChange?.h1,
    ),

    priceChange6h: toNumber(
      priceChange?.h6,
    ),

    priceChange24h: toNumber(
      priceChange?.h24,
    ),

    feeApr,

    rewardApr: 0,

    totalApr: feeApr,

    updatedAt: now,
  };
}