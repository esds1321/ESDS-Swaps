import type { Address } from "viem";

/* ============================================================
 * Realtime Pool
 * ============================================================ */

export interface RealtimePoolData {
  pairAddress: Address;

  chainId: number;

  dex: string;

  /* =========================
   * Token
   * ========================= */

  token0: {
    address: Address;
    symbol: string;
    name: string;
    decimals: number;
    priceUsd: number;
  };

  token1: {
    address: Address;
    symbol: string;
    name: string;
    decimals: number;
    priceUsd: number;
  };

  /* =========================
   * Reserves
   * ========================= */

  reserve0: bigint;
  reserve1: bigint;

  reserve0Formatted: number;
  reserve1Formatted: number;

  /* =========================
   * LP
   * ========================= */

  totalSupply: bigint;

  lpPriceUsd: number;

  /* =========================
   * Liquidity
   * ========================= */

  tvlUsd: number;

  liquidityUsd: number;

  /* =========================
   * Volume
   * ========================= */

  volume5m: number;

  volume1h: number;

  volume6h: number;

  volume24h: number;

  /* =========================
   * Transactions
   * ========================= */

  tx5m: {
    buys: number;
    sells: number;
  };

  tx1h: {
    buys: number;
    sells: number;
  };

  tx24h: {
    buys: number;
    sells: number;
  };

  /* =========================
   * Price Change
   * ========================= */

  priceChange5m: number;

  priceChange1h: number;

  priceChange6h: number;

  priceChange24h: number;

  /* =========================
   * APR
   * ========================= */

  feeApr: number;

  rewardApr: number;

  totalApr: number;

  /* =========================
   * Timestamp
   * ========================= */

  updatedAt: number;
}

/* ============================================================
 * DexScreener
 * ============================================================ */

export interface DexScreenerResponse {
  schemaVersion: string;

  pairs: DexScreenerPair[];
}

export interface DexScreenerPair {
  chainId: string;

  dexId: string;

  pairAddress: string;

  url: string;

  baseToken: {
    address: string;
    symbol: string;
    name: string;
  };

  quoteToken: {
    address: string;
    symbol: string;
    name: string;
  };

  priceNative: string;

  priceUsd: string;

  liquidity: {
    usd: number;
    base: number;
    quote: number;
  };

  volume: {
    h24?: number;
    h6?: number;
    h1?: number;
    m5?: number;
  };

  priceChange: {
    h24?: number;
    h6?: number;
    h1?: number;
    m5?: number;
  };

  txns: {
    h24?: {
      buys: number;
      sells: number;
    };

    h1?: {
      buys: number;
      sells: number;
    };

    m5?: {
      buys: number;
      sells: number;
    };
  };

  fdv?: number;

  marketCap?: number;
}

/* ============================================================
 * Single Pool Hook
 * ============================================================ */

export interface RealtimePoolOptions {
  enabled?: boolean;

  polling?: boolean;

  refreshInterval?: number;

  initialData?: RealtimePoolData | null;
}

/* ============================================================
 * Multiple Pools Hook
 * ============================================================ */

export interface RealtimePoolsOptions {
  enabled?: boolean;

  polling?: boolean;

  refreshInterval?: number;
}

/* ============================================================
 * Hook Result (Single)
 * ============================================================ */

export interface RealtimePoolResult {
  data: RealtimePoolData | null;

  isLoading: boolean;

  isFetching: boolean;

  isSuccess: boolean;

  isError: boolean;

  error: Error | null;

  updatedAt: number;

  network?: string;

  enabled: boolean;

  queryKey: readonly unknown[];

  refetch: () => Promise<unknown>;
}

/* ============================================================
 * Hook Result (Multiple)
 * ============================================================ */

export interface RealtimePoolsResult {
  pools: RealtimePoolData[];

  byAddress: Map<string, RealtimePoolData>;

  getPool: (
    pairAddress?: Address,
  ) => RealtimePoolData | null;

  isLoading: boolean;

  isFetching: boolean;

  isSuccess: boolean;

  isError: boolean;

  error: Error | null;

  updatedAt: number;

  network?: string;

  enabled: boolean;

  refetch: () => Promise<unknown>;
}