import { formatUnits } from "viem";

export function calculateTVL(
  reserve0: bigint,
  reserve1: bigint,
  decimals0: number,
  decimals1: number,
  price0: number,
  price1: number,
): number {
  const amount0 =
    Number(formatUnits(reserve0, decimals0));

  const amount1 =
    Number(formatUnits(reserve1, decimals1));

  return amount0 * price0 + amount1 * price1;
}

export function calculateLPPrice(
  tvlUsd: number,
  totalSupply: bigint,
): number {
  if (totalSupply === 0n) return 0;

  const supply =
    Number(formatUnits(totalSupply, 18));

  if (supply === 0) return 0;

  return tvlUsd / supply;
}