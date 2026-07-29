// app/features/Component/pool/services/pool.service.ts

import type { Address, PublicClient } from "viem";

import type {
  PoolItem,
  PoolPosition,
  AddLiquiditySimulation,
  RemoveLiquiditySimulation,
} from "../types/pool";

import {
  quote,
  estimateMintedLp,
  getTokensFromLp,
  calculateSlippageMinAmount,
  calculateShareOfPool,
} from "./liquidity";

import { fetchPairPositionData } from "./pool/pair";
import { mapToUserPosition } from "./pool/mapper";

/* ============================================================
 * USER POSITION
 * ========================================================== */

export async function getUserPoolPosition(
  publicClient: PublicClient,
  pool: PoolItem,
  wallet: Address,
): Promise<PoolPosition | null> {
  try {
    const raw = await fetchPairPositionData({
      publicClient,
      pairAddress: pool.poolAddress,
      userAddress: wallet,
    });

    return mapToUserPosition({
      ...raw,
      token0Decimals: pool.token0.decimals,
      token1Decimals: pool.token1.decimals,
    });
  } catch (error) {
    console.error("[Pool Position]", error);
    return null;
  }
}

/* ============================================================
 * ADD LIQUIDITY
 * ========================================================== */

export function calculateAddLiquidity(
  amountA: bigint,
  reserveA: bigint,
  reserveB: bigint,
  totalSupply: bigint,
  slippage = 0.5,
): AddLiquiditySimulation {
  let idealAmountB = amountA;

  // existing pool
  if (reserveA > 0n && reserveB > 0n) {
    idealAmountB = quote(amountA, reserveA, reserveB);
  }

  const minAmountA = calculateSlippageMinAmount(
    amountA,
    slippage,
  );

  const minAmountB = calculateSlippageMinAmount(
    idealAmountB,
    slippage,
  );

  const estimatedLpMinted = estimateMintedLp(
    amountA,
    idealAmountB,
    reserveA,
    reserveB,
    totalSupply,
  );

  return {
    idealAmountB,
    minAmountA,
    minAmountB,
    estimatedLpMinted,
  };
}

/* ============================================================
 * REMOVE LIQUIDITY
 * ========================================================== */

export function calculateRemoveLiquidity(
  liquidity: bigint,
  totalSupply: bigint,
  reserveA: bigint,
  reserveB: bigint,
  slippage = 0.5,
): RemoveLiquiditySimulation {
  const {
    amountA,
    amountB,
  } = getTokensFromLp(
    liquidity,
    totalSupply,
    reserveA,
    reserveB,
  );

  return {
    expectedAmountA: amountA,
    expectedAmountB: amountB,

    minAmountA: calculateSlippageMinAmount(
      amountA,
      slippage,
    ),

    minAmountB: calculateSlippageMinAmount(
      amountB,
      slippage,
    ),
  };
}

/* ============================================================
 * POOL SHARE
 * ========================================================== */

export function getPoolShare(
  lpBalance: bigint,
  totalSupply: bigint,
): string {
  return calculateShareOfPool(
    lpBalance,
    totalSupply,
  );
}

/* ============================================================
 * POOL STATE
 * ========================================================== */

export function isPoolEmpty(
  reserveA: bigint,
  reserveB: bigint,
): boolean {
  return reserveA === 0n || reserveB === 0n;
}

export function hasLiquidity(
  lpBalance: bigint,
): boolean {
  return lpBalance > 0n;
}