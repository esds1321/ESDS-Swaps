import type { Address, Chain } from "viem";

import {
  mainnet,
  bsc,
  polygon,
  base,
} from "viem/chains";

/* ============================================================
   DEX TYPE
============================================================ */

export type DexType =
  | "uniswap-v2"
  | "pancakeswap-v2"
  | "quickswap";

/* ============================================================
   CHAIN CONFIG
============================================================ */

export interface ChainConfig {
  chainId: number;

  name: string;
  shortName: string;

  color: string;
  logo: string;

  dex: string;
  dexLogo: string;
  type: DexType;

  router: Address;
  factory: Address;
  wrappedNative: Address;

  // TAMBAHKAN INI
  viemChain: Chain;

  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };

  explorer: string;
  explorerName: string;

  rpc: string[];

  multicall: Address;

  testnet?: boolean;
}
// Menjaga kompatibilitas dengan kode lama
export type RouterConfig = ChainConfig;

/* ============================================================
   CHAINS
============================================================ */

export const CHAINS: Readonly<Record<number, ChainConfig>> = {
  /* ========================================================
      Ethereum
  ======================================================== */
  1: {
    chainId: 1,
    name: "Ethereum",
    viemChain: mainnet,
    shortName: "ETH",
    color: "#627EEA",
    logo: "/chains/ethereum.svg",
    
    dex: "Uniswap V2",
    dexLogo: "/dex/uniswap.svg",
    type: "uniswap-v2",
    
    router: "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D",
    factory: "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f",
    wrappedNative: "0xC02aaA39b223FE8D0A0E5C4F27eAD9083C756Cc2",
    
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    
    explorer: "https://etherscan.io",
    explorerName: "Etherscan",
    
    rpc: [
      "https://ethereum-rpc.publicnode.com",
      "https://eth.llamarpc.com",
      "https://rpc.ankr.com/eth",
    ],
    multicall: "0xcA11bde05977b3631167028862bE2a173976CA11",
  },

  /* ========================================================
      BNB Smart Chain
  ======================================================== */
  56: {
    chainId: 56,
    name: "BNB Smart Chain",
    viemChain: bsc,
    shortName: "BNB",
    color: "#F3BA2F",
    logo: "/chains/bnb.svg",
    
    dex: "PancakeSwap V2",
    dexLogo: "/dex/pancakeswap.svg",
    type: "pancakeswap-v2",
    
    router: "0x10ED43C718714eb63d5aA57B78B54704E256024E",
    factory: "0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73",
    wrappedNative: "0xBB4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",
    
    nativeCurrency: {
      name: "BNB",
      symbol: "BNB",
      decimals: 18,
    },
    
    explorer: "https://bscscan.com",
    explorerName: "BscScan",
    
    rpc: [
      "https://bsc-dataseed.binance.org",
      "https://bsc-dataseed1.defibit.io",
    ],
    multicall: "0xcA11bde05977b3631167028862bE2a173976CA11",
  },

  /* ========================================================
      Polygon
  ======================================================== */
  137: {
    chainId: 137,
    name: "Polygon",
    viemChain: polygon,
    shortName: "Polygon",
    color: "#8247E5",
    logo: "/chains/polygon.svg",
    
    dex: "QuickSwap",
    dexLogo: "/dex/quickswap.svg",
    type: "quickswap",
    
    router: "0xa5E0829CaCED8fFDD4De3c43696c57F7D7A678ff",
    factory: "0x5757371414417b8c6caad45baef941abc7d3ab32",
    wrappedNative: "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270",
    
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18,
    },
    
    explorer: "https://polygonscan.com",
    explorerName: "PolygonScan",
    
    rpc: [
      "https://polygon-bor-rpc.publicnode.com",
      "https://polygon.llamarpc.com",
      "https://rpc.ankr.com/polygon",
    ],
    multicall: "0xcA11bde05977b3631167028862bE2a173976CA11",
  },

  /* ========================================================
      Base (NEW)
  ======================================================== */
  8453: {
    chainId: 8453,
    name: "Base",
    viemChain: base,
    shortName: "Base",
    color: "#0052FF",
    logo: "/chains/base.svg",
    
    dex: "Uniswap V2",
    dexLogo: "/dex/uniswap.svg", // Anda bisa mengubahnya ke logo dex spesifik jika ada
    type: "uniswap-v2",
    
    // Alamat resmi Uniswap V2 di jaringan Base
    router: "0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24",
    factory: "0x8909Dc15e40173Ff4699343b6eB8132c65e18eC6",
    wrappedNative: "0x4200000000000000000000000000000000000006", // WETH di Base
    
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    
    explorer: "https://basescan.org",
    explorerName: "Basescan",
    
    rpc: [
      "https://mainnet.base.org",
      "https://base-rpc.publicnode.com",
    ],
    multicall: "0xcA11bde05977b3631167028862bE2a173976CA11",
  },
} as const;

/* ============================================================
   CORE HELPERS
============================================================ */

export function getRouter(chainId?: number): ChainConfig | null {
  return chainId ? CHAINS[chainId] ?? null : null;
}

export function requireRouter(chainId?: number): ChainConfig {
  const config = getRouter(chainId);
  if (!config) {
    throw new Error(`Unsupported chain (${chainId ?? "unknown"})`);
  }
  return config;
}

// Alias agar nama function lebih relevan dengan arsitektur baru
export const getChainConfig = getRouter;
export const getRouterConfig = getRouter;

export function isSupportedChain(chainId?: number): boolean {
  return getRouter(chainId) !== null;
}

export function isTestnet(chainId?: number): boolean {
  return getRouter(chainId)?.testnet ?? false;
}

export function isMainnet(chainId?: number): boolean {
  return isSupportedChain(chainId) && !isTestnet(chainId);
}

export function getSupportedChains(): number[] {
  return Object.keys(CHAINS).map(Number);
}

export function getSupportedDexes(): string[] {
  return [...new Set(Object.values(CHAINS).map((chain) => chain.dex))];
}

/* ============================================================
   UI & INFO HELPERS
============================================================ */

export function getChainName(chainId?: number): string | null {
  return getRouter(chainId)?.name ?? null;
}

export function getChainShortName(chainId?: number): string | null {
  return getRouter(chainId)?.shortName ?? null;
}

export function getChainColor(chainId?: number): string | null {
  return getRouter(chainId)?.color ?? null;
}

export function getChainLogo(chainId?: number): string | null {
  return getRouter(chainId)?.logo ?? null;
}

export function getNativeCurrency(chainId?: number) {
  return getRouter(chainId)?.nativeCurrency ?? null;
}

export function getNativeSymbol(chainId?: number): string | null {
  return getRouter(chainId)?.nativeCurrency.symbol ?? null;
}

/* ============================================================
   CONTRACT HELPERS
============================================================ */

export function getRouterAddress(chainId?: number): Address | null {
  return getRouter(chainId)?.router ?? null;
}

export function getFactoryAddress(chainId?: number): Address | null {
  return getRouter(chainId)?.factory ?? null;
}

export function getWrappedNative(chainId?: number): Address | null {
  return getRouter(chainId)?.wrappedNative ?? null;
}

export function getMulticallAddress(chainId?: number): Address | null {
  return getRouter(chainId)?.multicall ?? null;
}

export function getDexName(chainId?: number): string | null {
  return getRouter(chainId)?.dex ?? null;
}

export function getDexType(chainId?: number): DexType | null {
  return getRouter(chainId)?.type ?? null;
}

export function getDexLogo(chainId?: number): string | null {
  return getRouter(chainId)?.dexLogo ?? null;
}

export function getRpcUrls(chainId?: number): string[] {
  return getRouter(chainId)?.rpc ?? [];
}

export function isV2Dex(chainId?: number): boolean {
  const type = getDexType(chainId);
  return (
    type === "uniswap-v2" ||
    type === "pancakeswap-v2" ||
    type === "quickswap"
  );
}

/* ============================================================
   EXPLORER HELPERS
============================================================ */

export function getExplorerBaseUrl(chainId?: number): string | null {
  return getRouter(chainId)?.explorer ?? null;
}

export function getExplorerName(chainId?: number): string | null {
  return getRouter(chainId)?.explorerName ?? null;
}

export function getExplorerTxUrl(
  chainId?: number,
  hash?: string | null
): string | null {
  const baseExplorer = getExplorerBaseUrl(chainId);
  if (!baseExplorer || !hash) return null;
  return `${baseExplorer}/tx/${hash}`;
}

export function getExplorerAddressUrl(
  chainId?: number,
  address?: string | null
): string | null {
  const baseExplorer = getExplorerBaseUrl(chainId);
  if (!baseExplorer || !address) return null;
  return `${baseExplorer}/address/${address}`;
}

export function getExplorerTokenUrl(
  chainId?: number,
  token?: string | null
): string | null {
  const baseExplorer = getExplorerBaseUrl(chainId);
  if (!baseExplorer || !token) return null;
  return `${baseExplorer}/token/${token}`;
}

export function getExplorerBlockUrl(
  chainId?: number,
  block?: bigint | number | string | null
): string | null {
  const baseExplorer = getExplorerBaseUrl(chainId);
  if (!baseExplorer || block == null) return null;
  return `${baseExplorer}/block/${block}`;
}