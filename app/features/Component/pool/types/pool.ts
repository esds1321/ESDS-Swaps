import type { Address, Hash } from "viem";

/* ==========================================================
 * TOKEN
========================================================== */

export interface TokenConfig {
  address: Address;

  symbol: string;

  name: string;

  decimals: number;

  chainId: number;

  logoURI?: string;

  isNative?: boolean;

  wrappedAddress?: Address;
}

/* ==========================================================
 * POOL
========================================================== */

export interface Pool {
  id: Address;

  poolAddress: Address;

  lpToken: Address;

  chainId: number;

  dex: string;

  type: "stable" | "volatile";

  token0: TokenConfig;

  token1: TokenConfig;

  /**
   * Human readable reserve
   * contoh:
   * 152.43 ETH
   */
  reserve0: number;

  reserve1: number;

  /**
   * raw reserve dari blockchain
   * optional kalau nanti dibutuhkan
   */
  reserve0Raw?: bigint;

  reserve1Raw?: bigint;

  feeTier: number;

  tvl: number;

  volume24h: number;

  fee24h: number;

  apr: number;

  
}

/* ==========================================================
 * Backward Compatibility
========================================================== */

export type PoolItem = Pool;

export type PoolToken = TokenConfig;

/* ==========================================================
 * USER POSITION
========================================================== */

export interface UserPosition {
  poolId: Address;

  liquidity: number;

  lpBalance: number;

  token0Amount: number;

  token1Amount: number;

  share: number;

  feesEarned: number;
}

export type PoolPosition = UserPosition;

/* ==========================================================
 * FETCH PARAMS
========================================================== */

export interface GetPoolPositionParams {
  chainId: number;

  pool: Pool;

  wallet: Address;
}

/* ==========================================================
 * FILTER
========================================================== */

export type PoolType =
  | "stable"
  | "volatile";

export type PoolFilter =
  | "All"
  | "Stable"
  | "Volatile"
  | "Highest APR"
  | "Highest TVL";

/* ==========================================================
 * SETTINGS
========================================================== */

export interface TransactionSettings {
  slippageTolerance: number;

  deadlineMinutes: number;
}

/* ==========================================================
 * ADD LIQUIDITY
========================================================== */

export interface AddLiquiditySimulation {
  idealAmountB: bigint;

  minAmountA: bigint;

  minAmountB: bigint;

  estimatedLpMinted: bigint;
}

/* ==========================================================
 * REMOVE LIQUIDITY
========================================================== */

export interface RemoveLiquiditySimulation {
  expectedAmountA: bigint;

  expectedAmountB: bigint;

  minAmountA: bigint;

  minAmountB: bigint;
}

/* ==========================================================
 * TRANSACTION RESULT
========================================================== */

export interface LiquidityTransactionResult {
  success: boolean;

  hash?: Hash;

  errorMessage?: string;

  actualAmount0?: bigint;

  actualAmount1?: bigint;

  actualLiquidity?: bigint;
}

/* ==========================================================
 * FACTORY
========================================================== */

export interface FactoryConfig {
  chainId: number;

  dex: string;

  factory: Address;

  router: Address;

  initCodeHash?: Hash;
}

/* ==========================================================
 * DISCOVERY
========================================================== */

export interface PoolDiscoveryResult {
  pools: Pool[];

  chainId: number;

  dex: string;

  scanned: number;

  found: number;
}