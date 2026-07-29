import { formatUnits } from "viem";

import type {
  Pool,
  PoolToken,
  PoolPosition,
} from "../../types/pool";

/* ============================================================
   TOKEN
============================================================ */

export function mapToTokenConfig(
  address: `0x${string}`,
  symbol: string,
  decimals: number,
  options?: {
    name?: string;
    logoURI?: string;
    chainId?: number;
    isNative?: boolean;
    wrappedAddress?: `0x${string}`;
  },
): PoolToken {
  return {
    address,
    symbol,
    decimals,

    name: options?.name ?? symbol,

    logoURI: options?.logoURI,

    chainId: options?.chainId ?? 0,

    isNative: options?.isNative ?? false,

    wrappedAddress: options?.wrappedAddress,
  };
}

/* ============================================================
   RAW POOL
============================================================ */

export interface RawPoolData {
  pairAddress: `0x${string}`;

  token0: PoolToken;

  token1: PoolToken;

  reserve0: bigint;

  reserve1: bigint;

  chainId: number;

  dex: string;

  volume24h?: number;

  tvl?: number;

  apr?: number;

  fee24h?: number;

  feeTier?: number;

  token0Price?: number;

  token1Price?: number;

  type?: "stable" | "volatile";
}

/* ============================================================
   POOL
============================================================ */

export function mapToPoolConfig(
  raw: RawPoolData,
): Pool {
  const reserve0 = Number(
    formatUnits(
      raw.reserve0,
      raw.token0.decimals,
    ),
  );

  const reserve1 = Number(
    formatUnits(
      raw.reserve1,
      raw.token1.decimals,
    ),
  );

  /* ========================================================
     TVL
  ======================================================== */

  let tvl = raw.tvl ?? 0;

  if (
    tvl === 0 &&
    raw.token0Price !== undefined &&
    raw.token1Price !== undefined
  ) {
    tvl =
      reserve0 * raw.token0Price +
      reserve1 * raw.token1Price;
  }

  /* ========================================================
     POOL TYPE
  ======================================================== */

  const stableCoins = [
    "USDC",
    "USDT",
    "DAI",
    "USDC.E",
    "USDBC",
    "FDUSD",
    "USDE",
  ];

  const token0Symbol =
    raw.token0.symbol.toUpperCase();

  const token1Symbol =
    raw.token1.symbol.toUpperCase();

  const detectedType =
    stableCoins.includes(token0Symbol) &&
    stableCoins.includes(token1Symbol)
      ? "stable"
      : "volatile";

  const type =
    raw.type ?? detectedType;

  /* ========================================================
     RETURN
  ======================================================== */

  return {
    id: raw.pairAddress,

    poolAddress: raw.pairAddress,

    lpToken: raw.pairAddress,

    chainId: raw.chainId,

    dex: raw.dex,

    type,

    token0: raw.token0,

    token1: raw.token1,

    reserve0,

    reserve1,

    reserve0Raw: raw.reserve0,

    reserve1Raw: raw.reserve1,

    feeTier: raw.feeTier ?? 0.3,

    tvl,

    volume24h:
      raw.volume24h ?? 0,

    fee24h:
      raw.fee24h ?? 0,

    apr:
      raw.apr ?? 0,
  };
}

/* ============================================================
   RAW USER POSITION
============================================================ */

export interface RawUserPosition {
  poolId: `0x${string}`;

  userLpBalance: bigint;

  totalSupply: bigint;

  reserve0: bigint;

  reserve1: bigint;

  token0Decimals: number;

  token1Decimals: number;

  lpDecimals?: number;
}

/* ============================================================
   USER POSITION
============================================================ */

export function mapToUserPosition(
  raw: RawUserPosition,
): PoolPosition {
  const lpDecimals =
    raw.lpDecimals ?? 18;

  if (
    raw.totalSupply === 0n ||
    raw.userLpBalance === 0n
  ) {
    return {
      poolId: raw.poolId,

      liquidity: 0,

      lpBalance: 0,

      token0Amount: 0,

      token1Amount: 0,

      share: 0,

      feesEarned: 0,
    };
  }

  const amount0 =
    (raw.reserve0 * raw.userLpBalance) /
    raw.totalSupply;

  const amount1 =
    (raw.reserve1 * raw.userLpBalance) /
    raw.totalSupply;

  const share =
    Number(
      (raw.userLpBalance * 1000000n) /
      raw.totalSupply,
    ) / 10000;

  return {
    poolId: raw.poolId,

    liquidity: Number(
      formatUnits(
        raw.userLpBalance,
        lpDecimals,
      ),
    ),

    lpBalance: Number(
      formatUnits(
        raw.userLpBalance,
        lpDecimals,
      ),
    ),

    token0Amount: Number(
      formatUnits(
        amount0,
        raw.token0Decimals,
      ),
    ),

    token1Amount: Number(
      formatUnits(
        amount1,
        raw.token1Decimals,
      ),
    ),

    share,

    feesEarned: 0,
  };
}

/* ============================================================
   HELPERS
============================================================ */

export function calculateTVL(
  reserve0: string,
  reserve1: string,
  price0: number,
  price1: number,
): number {
  return (
    Number(reserve0) * price0 +
    Number(reserve1) * price1
  );
}

export function calculateSharePercent(
  userLiquidity: bigint,
  totalSupply: bigint,
): number {
  if (
    userLiquidity === 0n ||
    totalSupply === 0n
  ) {
    return 0;
  }

  return (
    Number(
      (userLiquidity * 1000000n) /
      totalSupply,
    ) / 10000
  );
}