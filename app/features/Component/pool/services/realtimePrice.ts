import { DexScreenerPair } from "../types/realtime";

export function getToken0Price(
  pair: DexScreenerPair,
): number {
  return Number(pair.priceUsd);
}

export function getToken1Price(
  pair: DexScreenerPair,
): number {
  const base =
    Number(pair.liquidity.base);

  const quote =
    Number(pair.liquidity.quote);

  if (base === 0) return 0;

  const tvl =
    Number(pair.liquidity.usd);

  const token0Price =
    Number(pair.priceUsd);

  const token0Value =
    base * token0Price;

  const token1Value =
    tvl - token0Value;

  if (quote === 0) return 0;

  return token1Value / quote;
}

export function estimateTokenPrice(
  reserve: number,
  usdValue: number,
): number {
  if (reserve === 0) return 0;

  return usdValue / reserve;
}