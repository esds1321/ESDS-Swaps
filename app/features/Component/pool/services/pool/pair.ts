import type {
  Address,
  PublicClient,
} from "viem";

import { PAIR_ABI } from "./pair.abi";

export interface FetchPoolDataParams {
  publicClient: PublicClient;
  pairAddress: Address;

  token0Decimals?: number;
  token1Decimals?: number;
}


/* ==========================================================
   CACHE
========================================================== */

interface PairCacheData {
  pairAddress: Address;

  reserve0: bigint;
  reserve1: bigint;

  lastUpdated: number;

  token0Address: Address;
  token1Address: Address;

  totalSupply: bigint;

  isEmpty: boolean;
}

const pairCache = new Map<string, PairCacheData>();

const pendingPairRequests = new Map<
  string,
  Promise<PairCacheData>
>();

export function clearPairCache() {
  pairCache.clear();
  pendingPairRequests.clear();
}

/* ==========================================================
    FETCH PAIR DATA
========================================================== */

export async function fetchPairData({
  publicClient,
  pairAddress,
}: FetchPoolDataParams): Promise<PairCacheData> {

  const key =
    `${publicClient.chain?.id}:${pairAddress}`;

  const cached = pairCache.get(key);

  if (cached) {
    return cached;
  }

  const pending = pendingPairRequests.get(key);

  if (pending) {
    return pending;
  }

  const request = (async () => {
    try {

      const [
        reserves,
        token0Address,
        token1Address,
        totalSupply,
      ] = await Promise.all([
        publicClient.readContract({
          address: pairAddress,
          abi: PAIR_ABI,
          functionName: "getReserves",
        }),

        publicClient.readContract({
          address: pairAddress,
          abi: PAIR_ABI,
          functionName: "token0",
        }),

        publicClient.readContract({
          address: pairAddress,
          abi: PAIR_ABI,
          functionName: "token1",
        }),

        publicClient.readContract({
          address: pairAddress,
          abi: PAIR_ABI,
          functionName: "totalSupply",
        }),
      ]);

      const [reserve0, reserve1, lastUpdated] =
        reserves as [bigint, bigint, number];

      const result: PairCacheData = {

        pairAddress,

        reserve0,
        reserve1,

        lastUpdated,

        token0Address:
          token0Address as Address,

        token1Address:
          token1Address as Address,

        totalSupply:
          totalSupply as bigint,

        isEmpty:
          reserve0 === 0n &&
          reserve1 === 0n,
      };

      pairCache.set(key, result);

      return result;

    } finally {
      pendingPairRequests.delete(key);
    }
  })();

  pendingPairRequests.set(key, request);

  return request;
}


//new fungsi 
export async function fetchManyPairData(
  publicClient: PublicClient,
  pairAddresses: Address[],
): Promise<PairCacheData[]> {

  if (!pairAddresses.length) {
    return [];
  }

  // multicall getReserves
  const reserveCalls = pairAddresses.map((address) => ({
    address,
    abi: PAIR_ABI,
    functionName: "getReserves",
  }));

  // multicall token0
  const token0Calls = pairAddresses.map((address) => ({
    address,
    abi: PAIR_ABI,
    functionName: "token0",
  }));

  // multicall token1
  const token1Calls = pairAddresses.map((address) => ({
    address,
    abi: PAIR_ABI,
    functionName: "token1",
  }));

  // multicall totalSupply
  const supplyCalls = pairAddresses.map((address) => ({
    address,
    abi: PAIR_ABI,
    functionName: "totalSupply",
  }));

  const [
    reserves,
    token0s,
    token1s,
    supplies,
  ] = await Promise.all([
    publicClient.multicall({
      contracts: reserveCalls,
      allowFailure: true,
    }),
    publicClient.multicall({
      contracts: token0Calls,
      allowFailure: true,
    }),
    publicClient.multicall({
      contracts: token1Calls,
      allowFailure: true,
    }),
    publicClient.multicall({
      contracts: supplyCalls,
      allowFailure: true,
    }),
  ]);

  return pairAddresses.map((pairAddress, i) => {

    const reserveResult = reserves[i];
    const token0Result = token0s[i];
    const token1Result = token1s[i];
    const supplyResult = supplies[i];

    if (
      reserveResult.status !== "success" ||
      token0Result.status !== "success" ||
      token1Result.status !== "success" ||
      supplyResult.status !== "success"
    ) {
      throw new Error(`Failed loading ${pairAddress}`);
    }

    const [reserve0, reserve1, lastUpdated] =
      reserveResult.result as [bigint, bigint, number];

    return {
      pairAddress,
      reserve0,
      reserve1,
      lastUpdated,
      token0Address: token0Result.result as Address,
      token1Address: token1Result.result as Address,
      totalSupply: supplyResult.result as bigint,
      isEmpty: reserve0 === 0n && reserve1 === 0n,
    };
  });
}
/* ==========================================================
    USER POSITION
========================================================== */

export interface FetchUserPositionParams {
  publicClient: PublicClient;

  pairAddress: Address;

  userAddress: Address;
}

/* ==========================================================
    LP BALANCE
========================================================== */

export async function fetchUserLpBalance({
  publicClient,
  pairAddress,
  userAddress,
}: FetchUserPositionParams): Promise<bigint> {
  try {
    const balance =
      await publicClient.readContract({
        address: pairAddress,
        abi: PAIR_ABI,
        functionName: "balanceOf",
        args: [userAddress],
      });

    return balance as bigint;
  } catch (error) {
    console.error(
      `[Pair] LP Balance`,
      error,
    );

    return 0n;
  }
}

/* ==========================================================
    FETCH USER POSITION
========================================================== */

export async function fetchPairPositionData({
  publicClient,
  pairAddress,
  userAddress,
}: FetchUserPositionParams) {
  try {
    const [
      userLpBalance,
      totalSupply,
      reserves,
    ] = await Promise.all([
      publicClient.readContract({
        address: pairAddress,
        abi: PAIR_ABI,
        functionName: "balanceOf",
        args: [userAddress],
      }),

      publicClient.readContract({
        address: pairAddress,
        abi: PAIR_ABI,
        functionName: "totalSupply",
      }),

      publicClient.readContract({
        address: pairAddress,
        abi: PAIR_ABI,
        functionName: "getReserves",
      }),
    ]);

    const [reserve0, reserve1] =
      reserves as [
        bigint,
        bigint,
        number,
      ];

    return {
      poolId: pairAddress,

      userLpBalance:
        userLpBalance as bigint,

      totalSupply:
        totalSupply as bigint,

      reserve0,

      reserve1,
    };
  } catch (error) {
    console.error(
      `[Pair] Position`,
      error,
    );

    throw error;
  }
}

