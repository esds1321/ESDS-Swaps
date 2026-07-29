import type { Address, PublicClient } from "viem";

import { PoolFactoryService } from "./pool/poolFactory";
import { fetchPairData } from "./pool/pair";
import { fetchTokenMetadata } from "./pool/tokens";
import { mapToPoolConfig, mapToTokenConfig } from "./pool/mapper";

import type { PoolItem, PoolToken } from "../types/pool";
import type { SupportedPair } from "../config/supported-pairs";

export interface LoadPoolsParams {
  publicClient: PublicClient;
  factoryAddress: Address;
  supportedPairs: SupportedPair[];
  dex?: string;
  chainId?: number;
  tokenPrices?: Record<Address, number>;
}

/* ============================================================
   HELPERS (STRICT CHECKSUM O(1) LOOKUP)
============================================================ */

function findSupportedTokenFromMap(
  tokenMap: Map<Address, PoolToken>,
  address: Address,
): PoolToken | undefined {
  // Tidak perlu .toLowerCase() karena viem sudah menjamin checksum standar ERC-55
  return tokenMap.get(address);
}


/* ============================================================
   CONCURRENCY
============================================================ */

const MAX_CONCURRENT = 6;

async function runConcurrent<T, R>(
  items: T[],
  worker: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = [];

  let index = 0;

  async function next() {
    while (index < items.length) {
      const current = index++;

      results[current] = await worker(items[current]);
    }
  }

  const workers = Array.from({
    length: Math.min(MAX_CONCURRENT, items.length),
  }, () => next());

  await Promise.all(workers);

  return results;
}
/* ============================================================
   LOAD POOLS
============================================================ */

export async function loadPools({
  publicClient,
  factoryAddress,
  supportedPairs,
  dex = "ESDS Swap",
  chainId,
  tokenPrices = {},
}: LoadPoolsParams): Promise<PoolItem[]> {
  const currentChainId = chainId ?? publicClient.chain?.id ?? 0;

  if (!supportedPairs.length) {
    return [];
  }

  const pairAddresses = new Set<Address>();
  const tokenMap = new Map<Address, PoolToken>();

  /* ==========================================================
      1. BUILD TOKEN MAP SYNCHRONOUSLY (O(1) LOOKUP)
  ========================================================== */
  for (const pair of supportedPairs) {
    tokenMap.set(pair.token0.address, pair.token0);
    tokenMap.set(pair.token1.address, pair.token1);
  }

  /* ==========================================================
      2. PARALLEL RESOLUTION OF PAIR ADDRESSES
  ========================================================== */
  const pairResults = await Promise.all(
    supportedPairs.map(async (pair) => {
      try {
        const pairAddress = await PoolFactoryService.getPoolAddress({
          publicClient,
          factoryAddress,
          tokenA: pair.token0.address,
          tokenB: pair.token1.address,
        });

        if ( process.env.NODE_ENV === "development" &&
           process.env.NEXT_PUBLIC_DEBUG_POOL === "true") {
          console.log({
            chainId: currentChainId,
            factory: factoryAddress,
            tokenA: pair.token0.symbol,
            tokenAAddress: pair.token0.address,
            tokenB: pair.token1.symbol,
            tokenBAddress: pair.token1.address,
            pair: pairAddress,
          });
        }

        return pairAddress;
      } catch {
        // Abaikan error pada individual pair agar tidak membatalkan Promise.all
        return null;
      }
    }),
  );

  for (const pairAddress of pairResults) {
    if (pairAddress) {
      pairAddresses.add(pairAddress);
    }
  }

  if (!pairAddresses.size) {
    return [];
  }

  /* ==========================================================
      3. LOAD ALL RESOLVED PAIRS IN PARALLEL
  ========================================================== */
const pools = await runConcurrent(
  [...pairAddresses],
  (pairAddress) =>
    loadSinglePool({
      publicClient,
      pairAddress,
      chainId: currentChainId,
      dex,
      tokenPrices,
      tokenMap,
    }),
);

  return pools.filter(Boolean) as PoolItem[];
}

/* ============================================================
   LOAD SINGLE POOL
============================================================ */

interface LoadSinglePoolParams {
  publicClient: PublicClient;
  pairAddress: Address;
  chainId: number;
  dex: string;
  tokenPrices: Record<Address, number>;
  tokenMap: Map<Address, PoolToken>;
}

async function loadSinglePool({
  publicClient,
  pairAddress,
  chainId,
  dex,
  tokenPrices,
  tokenMap,
}: LoadSinglePoolParams): Promise<PoolItem | null> {
  try {
    const pair = await fetchPairData({
      publicClient,
      pairAddress,
    });

    const [token0Meta, token1Meta] = await Promise.all([
      fetchTokenMetadata(publicClient, pair.token0Address),
      fetchTokenMetadata(publicClient, pair.token1Address),
    ]);

    // O(1) Lookup instant menggunakan alamat checksum langsung
    const supportedToken0 = findSupportedTokenFromMap(
      tokenMap,
      token0Meta.address,
    );
    const supportedToken1 = findSupportedTokenFromMap(
      tokenMap,
      token1Meta.address,
    );

    const token0 = mapToTokenConfig(
      token0Meta.address,
      supportedToken0?.symbol ?? token0Meta.symbol,
      supportedToken0?.decimals ?? token0Meta.decimals,
      {
        name: supportedToken0?.name ?? token0Meta.name,
        logoURI: supportedToken0?.logoURI,
        chainId,
        isNative: supportedToken0?.isNative,
        wrappedAddress: supportedToken0?.wrappedAddress,
      },
    );

    const token1 = mapToTokenConfig(
      token1Meta.address,
      supportedToken1?.symbol ?? token1Meta.symbol,
      supportedToken1?.decimals ?? token1Meta.decimals,
      {
        name: supportedToken1?.name ?? token1Meta.name,
        logoURI: supportedToken1?.logoURI,
        chainId,
        isNative: supportedToken1?.isNative,
        wrappedAddress: supportedToken1?.wrappedAddress,
      },
    );

    return mapToPoolConfig({
      pairAddress,
      token0,
      token1,
      reserve0: pair.reserve0,
      reserve1: pair.reserve1,
      chainId,
      dex,
      tvl: 0,
      volume24h: 0,
      fee24h: 0,
      apr: 0,
      token0Price: tokenPrices[token0.address] ?? 0,
      token1Price: tokenPrices[token1.address] ?? 0,
    });
  } catch (error) {
    console.error("[PoolLoader]", error);
    return null;
  }
}

/* ============================================================
   REFRESH
============================================================ */

export async function refreshPools(
  params: LoadPoolsParams,
): Promise<PoolItem[]> {
  return loadPools(params);
}

/* ============================================================
   EXPORT
============================================================ */

export const PoolLoaderService = {
  loadPools,
  refreshPools,
};