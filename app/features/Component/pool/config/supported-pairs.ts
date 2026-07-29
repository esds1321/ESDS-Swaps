import {
  getAddress,
  type Address,
} from "viem";

import { CHAINS } from "./router-config";
import { TOKEN_ICONS } from "./token-icons";
import type { PoolToken } from "../types/pool";

export interface SupportedPair {
  token0: PoolToken;
  token1: PoolToken;
}

/* ============================================================
   CHAINS CONFIG (NON-NULL ASSERTION FOR STRICT COMPILE SAFETY)
============================================================ */

const ETHEREUM = CHAINS[1]!;
const BNB = CHAINS[56]!;
const POLYGON = CHAINS[137]!;
const BASE = CHAINS[8453]!; // Tambahkan Chain Base
const SEPOLIA = CHAINS[11155111]!;

/* ============================================================
   HELPERS
============================================================ */

const addr = (address: string): Address => getAddress(address);

/* ============================================================
   ETHEREUM TOKENS
============================================================ */

const ETH_TOKENS = {
  WETH: {
    address: addr(ETHEREUM.wrappedNative),
    symbol: `W${ETHEREUM.nativeCurrency.symbol}`,
    name: `Wrapped ${ETHEREUM.nativeCurrency.name}`,
    decimals: ETHEREUM.nativeCurrency.decimals,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.WETH,
  },
  USDC: {
    address: addr("0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"),
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.USDC,
  },
  USDT: {
    address: addr("0xdAC17F958D2ee523a2206206994597C13D831ec7"),
    symbol: "USDT",
    name: "Tether USD",
    decimals: 6,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.USDT,
  },
  WBTC: {
    address: addr("0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599"),
    symbol: "WBTC",
    name: "Wrapped Bitcoin",
    decimals: 8,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.WBTC,
  },
  DAI: {
    address: addr("0x6B175474E89094C44Da98b954EedeAC495271d0F"),
    symbol: "DAI",
    name: "Dai Stablecoin",
    decimals: 18,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.DAI,
  },
  LINK: {
    address: addr("0x514910771AF9Ca656af840dff83E8264EcF986CA"),
    symbol: "LINK",
    name: "Chainlink",
    decimals: 18,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.LINK,
  },
  UNI: {
    address: addr("0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984"),
    symbol: "UNI",
    name: "Uniswap",
    decimals: 18,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.UNI,
  },
  PEPE: {
    address: addr("0x6982508145454Ce325dDbE47a25d4ec3d2311933"),
    symbol: "PEPE",
    name: "Pepe",
    decimals: 18,
    chainId: ETHEREUM.chainId,
    logoURI: TOKEN_ICONS.PEPE,
  },
} satisfies Record<string, PoolToken>;

/* ============================================================
   BNB CHAIN TOKENS
============================================================ */

const BNB_TOKENS = {
  WBNB: {
    address: addr(BNB.wrappedNative),
    symbol: `W${BNB.nativeCurrency.symbol}`,
    name: `Wrapped ${BNB.nativeCurrency.name}`,
    decimals: BNB.nativeCurrency.decimals,
    chainId: BNB.chainId,
    logoURI: TOKEN_ICONS.WBNB,
  },
  USDT: {
    address: addr("0x55d398326f99059fF775485246999027B3197955"),
    symbol: "USDT",
    name: "Tether USD",
    decimals: 18,
    chainId: BNB.chainId,
    logoURI: TOKEN_ICONS.USDT,
  },
  USDC: {
    address: addr("0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d"),
    symbol: "USDC",
    name: "USD Coin",
    decimals: 18,
    chainId: BNB.chainId,
    logoURI: TOKEN_ICONS.USDC,
  },
  CAKE: {
    address: addr("0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82"),
    symbol: "CAKE",
    name: "PancakeSwap Token",
    decimals: 18,
    chainId: BNB.chainId,
    logoURI: TOKEN_ICONS.CAKE,
  },
  BTCB: {
    address: addr("0x7130d2A12B9BCbFAe4f2634d864A1Ee1Ce3Ead9c"),
    symbol: "BTCB",
    name: "BTCB Token",
    decimals: 18,
    chainId: BNB.chainId,
    logoURI: TOKEN_ICONS.BTCB,
  },
  ETH: {
    address: addr("0x2170Ed0880ac9A755fd29B2688956BD959F933F8"),
    symbol: "ETH",
    name: "Ethereum Token",
    decimals: 18,
    chainId: BNB.chainId,
    logoURI: TOKEN_ICONS.ETH,
  },
} satisfies Record<string, PoolToken>;

/* ============================================================
   POLYGON TOKENS
============================================================ */

const POLYGON_TOKENS = {
  WMATIC: {
    address: addr(POLYGON.wrappedNative),
    symbol: `W${POLYGON.nativeCurrency.symbol}`,
    name: `Wrapped ${POLYGON.nativeCurrency.name}`,
    decimals: POLYGON.nativeCurrency.decimals,
    chainId: POLYGON.chainId,
    logoURI: TOKEN_ICONS.WMATIC,
  },
  USDC: {
    address: addr("0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"),
    symbol: "USDC",
    name: "USD Coin (Bridged)",
    decimals: 6,
    chainId: POLYGON.chainId,
    logoURI: TOKEN_ICONS.USDC,
  },
  USDT: {
    address: addr("0xc2132D05D31c914a87C6611C10748AEb04B58e8F"),
    symbol: "USDT",
    name: "Tether USD",
    decimals: 6,
    chainId: POLYGON.chainId,
    logoURI: TOKEN_ICONS.USDT,
  },
  WETH: {
    address: addr("0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619"),
    symbol: "WETH",
    name: "Wrapped Ether",
    decimals: 18,
    chainId: POLYGON.chainId,
    logoURI: TOKEN_ICONS.WETH,
  },
  WBTC: {
    address: addr("0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6"),
    symbol: "WBTC",
    name: "Wrapped Bitcoin",
    decimals: 8,
    chainId: POLYGON.chainId,
    logoURI: TOKEN_ICONS.WBTC,
  },
} satisfies Record<string, PoolToken>;

/* ============================================================
   BASE TOKENS
============================================================ */

const BASE_TOKENS = {
  WETH: {
    address: addr(BASE.wrappedNative),
    symbol: `W${BASE.nativeCurrency.symbol}`,
    name: `Wrapped ${BASE.nativeCurrency.name}`,
    decimals: BASE.nativeCurrency.decimals,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.WETH,
  },
  USDC: {
    address: addr("0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"),
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.USDC,
  },
  cbBTC: {
    address: addr("0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf"),
    symbol: "cbBTC",
    name: "Coinbase Wrapped BTC",
    decimals: 8,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.cbBTC,
  },
  AERO: {
    address: addr("0x940181a94A35A4569E4529A3CDfB74e38FD98631"),
    symbol: "AERO",
    name: "Aerodrome",
    decimals: 18,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.AERO,
  },
  DEGEN: {
    address: addr("0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed"),
    symbol: "DEGEN",
    name: "Degen",
    decimals: 18,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.DEGEN,
  },
  BRETT: {
    address: addr("0x532f27101965dd16442E59d40670FfF34AE17424"),
    symbol: "BRETT",
    name: "Brett",
    decimals: 18,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.BRETT,
  },
  DAI: {
    address: addr("0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb"),
    symbol: "DAI",
    name: "Dai Stablecoin",
    decimals: 18,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.DAI,
  },
  USDbC: {
    address: addr("0xd9aAEc86B65D86f6A7B5B1b0c42FFA531710b6CA"),
    symbol: "USDbC",
    name: "USD Base Coin",
    decimals: 6,
    chainId: BASE.chainId,
    logoURI: TOKEN_ICONS.USDbC,
  },
} satisfies Record<string, PoolToken>;

/* ============================================================
   SEPOLIA TOKENS
============================================================ */



/* ============================================================
   SUPPORTED PAIRS
============================================================ */

export const SUPPORTED_PAIRS: Record<number, SupportedPair[]> = {
  // ETHEREUM: 9 Pools
  [ETHEREUM.chainId]: [
    { token0: ETH_TOKENS.WETH, token1: ETH_TOKENS.USDC },
    { token0: ETH_TOKENS.WETH, token1: ETH_TOKENS.USDT },
    { token0: ETH_TOKENS.WBTC, token1: ETH_TOKENS.WETH },
    { token0: ETH_TOKENS.USDC, token1: ETH_TOKENS.USDT },
    { token0: ETH_TOKENS.WETH, token1: ETH_TOKENS.DAI },
    { token0: ETH_TOKENS.DAI, token1: ETH_TOKENS.USDC },
    { token0: ETH_TOKENS.LINK, token1: ETH_TOKENS.WETH },
    { token0: ETH_TOKENS.UNI, token1: ETH_TOKENS.WETH },
    { token0: ETH_TOKENS.PEPE, token1: ETH_TOKENS.WETH },
  ],

  // BNB CHAIN: 5 Pools
  [BNB.chainId]: [
    { token0: BNB_TOKENS.WBNB, token1: BNB_TOKENS.USDT },
    { token0: BNB_TOKENS.WBNB, token1: BNB_TOKENS.USDC },
    { token0: BNB_TOKENS.CAKE, token1: BNB_TOKENS.WBNB },
    { token0: BNB_TOKENS.BTCB, token1: BNB_TOKENS.WBNB },
    { token0: BNB_TOKENS.ETH, token1: BNB_TOKENS.WBNB },
  ],

  // POLYGON: 5 Pools
  [POLYGON.chainId]: [
    { token0: POLYGON_TOKENS.WMATIC, token1: POLYGON_TOKENS.USDC },
    { token0: POLYGON_TOKENS.WMATIC, token1: POLYGON_TOKENS.USDT },
    { token0: POLYGON_TOKENS.WETH, token1: POLYGON_TOKENS.WMATIC },
    { token0: POLYGON_TOKENS.USDC, token1: POLYGON_TOKENS.USDT },
    { token0: POLYGON_TOKENS.WBTC, token1: POLYGON_TOKENS.WMATIC },
  ],

  // BASE: 9 Pools
  [BASE.chainId]: [
    { token0: BASE_TOKENS.WETH, token1: BASE_TOKENS.USDC },
    { token0: BASE_TOKENS.cbBTC, token1: BASE_TOKENS.WETH },
    { token0: BASE_TOKENS.AERO, token1: BASE_TOKENS.WETH },
    { token0: BASE_TOKENS.AERO, token1: BASE_TOKENS.USDC },
    { token0: BASE_TOKENS.DEGEN, token1: BASE_TOKENS.WETH },
    { token0: BASE_TOKENS.BRETT, token1: BASE_TOKENS.WETH },
    { token0: BASE_TOKENS.USDC, token1: BASE_TOKENS.USDbC },
    { token0: BASE_TOKENS.WETH, token1: BASE_TOKENS.DAI },
    { token0: BASE_TOKENS.WETH, token1: BASE_TOKENS.USDbC },
  ],
};

/* ============================================================
   CORE HELPERS
============================================================ */

export function getSupportedPairs(chainId?: number): SupportedPair[] {
  if (!chainId) {
    return [];
  }
  return SUPPORTED_PAIRS[chainId] ?? [];
}

export function hasSupportedPairs(chainId?: number): boolean {
  return getSupportedPairs(chainId).length > 0;
}

export function getSupportedTokens(chainId?: number): PoolToken[] {
  const pairs = getSupportedPairs(chainId);
  const map = new Map<Address, PoolToken>();

  for (const pair of pairs) {
    map.set(pair.token0.address, pair.token0);
    map.set(pair.token1.address, pair.token1);
  }

  return [...map.values()];
}

/* ============================================================
   EXTENDED ADVANCED HELPERS
============================================================ */

/**
 * Mengembalikan pemetaan (Map) dari Address ke PoolToken untuk lookup O(1).
 * Berguna di modul swap, routing, atau add liquidity untuk menghindari loop berulang.
 */
export function getSupportedTokenMap(chainId?: number): Map<Address, PoolToken> {
  return new Map(
    getSupportedTokens(chainId).map((token) => [
      token.address.toLowerCase() as Address,
      token,
    ]),
  );
}

/**
 * Mencari satu token berdasarkan address secara case-insensitive.
 */
export function findSupportedToken(
  chainId: number,
  address: Address,
): PoolToken | undefined {
  const target = address.toLowerCase();
  return getSupportedTokens(chainId).find(
    (token) => token.address.toLowerCase() === target,
  );
}

/**
 * Memvalidasi apakah suatu pasangan token (pair) didukung di jaringan tertentu.
 * Urutan tokenA dan tokenB tidak berpengaruh (agnotis urutan).
 */
export function isSupportedPair(
  chainId: number,
  tokenA: Address,
  tokenB: Address,
): boolean {
  const a = tokenA.toLowerCase();
  const b = tokenB.toLowerCase();

  return getSupportedPairs(chainId).some((pair) => {
    const t0 = pair.token0.address.toLowerCase();
    const t1 = pair.token1.address.toLowerCase();

    return (t0 === a && t1 === b) || (t0 === b && t1 === a);
  });
}