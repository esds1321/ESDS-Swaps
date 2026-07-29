import type {
  Address,
  PublicClient,
} from "viem";

import { FACTORY_ABI } from "./factory.abi";

export const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000" as Address;


/* ============================================================
   CACHE
============================================================ */

const pairCache = new Map<string, Address | null>();

const pendingPairRequests = new Map<
  string,
  Promise<Address | null>
>();

function createCacheKey(
  chainId: number | undefined,
  factory: Address,
  tokenA: Address,
  tokenB: Address,
) {
  const [a, b] =
    tokenA.toLowerCase() < tokenB.toLowerCase()
      ? [tokenA, tokenB]
      : [tokenB, tokenA];

  return `${chainId}:${factory}:${a}:${b}`;
}

export function clearFactoryCache() {
  pairCache.clear();
  pendingPairRequests.clear();
}


/* ============================================================
   TYPES
============================================================ */

export interface FactoryParams {
  publicClient: PublicClient;
  factoryAddress: Address;
}

export interface GetPoolAddressParams
  extends FactoryParams {
  tokenA: Address;
  tokenB: Address;
}

/* ============================================================
   GET PAIR
============================================================ */
export async function getPoolAddress({
  publicClient,
  factoryAddress,
  tokenA,
  tokenB,
}: GetPoolAddressParams): Promise<Address | null> {

  const key = createCacheKey(
    publicClient.chain?.id,
    factoryAddress,
    tokenA,
    tokenB,
  );

  const cached = pairCache.get(key);

  if (cached !== undefined) {
    return cached;
  }

  const pending = pendingPairRequests.get(key);

  if (pending) {
    return pending;
  }

  const request = (async () => {

    try {

      const pair =
        await publicClient.readContract({
          address: factoryAddress,
          abi: FACTORY_ABI,
          functionName: "getPair",
          args: [tokenA, tokenB],
        });

      const result =
        !pair || pair === ZERO_ADDRESS
          ? null
          : (pair as Address);

      pairCache.set(key, result);

      return result;

    } catch (error) {

      console.error(
        "[PoolFactory] getPoolAddress",
        error,
      );

      return null;

    } finally {
      pendingPairRequests.delete(key);
    }

  })();

  pendingPairRequests.set(key, request);

  return request;
}


//new fungsi//
export async function getPoolAddresses(
  params: FactoryParams,
  pairs: {
    tokenA: Address;
    tokenB: Address;
  }[],
): Promise<(Address | null)[]> {

  return Promise.all(
    pairs.map((pair) =>
      getPoolAddress({
        ...params,
        tokenA: pair.tokenA,
        tokenB: pair.tokenB,
      }),
    ),
  );
}



/* ============================================================
   TOTAL PAIRS
============================================================ */

export async function getAllPairsLength({
  publicClient,
  factoryAddress,
}: FactoryParams): Promise<number> {
  try {
    const total = await publicClient.readContract({
      address: factoryAddress,
      abi: FACTORY_ABI,
      functionName: "allPairsLength",
    });

    return Number(total);
  } catch (error) {
    console.error(
      "[PoolFactory] getAllPairsLength",
      error
    );

    return 0;
  }
}

/* ============================================================
   GET PAIR INDEX
============================================================ */

export async function getPairByIndex({
  publicClient,
  factoryAddress,
  index,
}: FactoryParams & {
  index: number;
}): Promise<Address | null> {
  try {
    const pair = await publicClient.readContract({
      address: factoryAddress,
      abi: FACTORY_ABI,
      functionName: "allPairs",
      args: [BigInt(index)],
    });

    if (
      !pair ||
      pair === ZERO_ADDRESS
    ) {
      return null;
    }

    return pair as Address;
  } catch (error) {
    console.error(
      "[PoolFactory] getPairByIndex",
      error
    );

    return null;
  }
}

/* ============================================================
   GET ALL PAIRS (MULTICALL)
============================================================ */

export async function getAllPairs({
  publicClient,
  factoryAddress,
}: FactoryParams): Promise<Address[]> {
  try {
    const total =
      await getAllPairsLength({
        publicClient,
        factoryAddress,
      });


 

    if (total <= 0) {
      return [];
    }

    const contracts = Array.from(
      { length: total },
      (_, i) => ({
        address: factoryAddress,
        abi: FACTORY_ABI,
        functionName: "allPairs" as const,
        args: [BigInt(i)],
      })
    );

    const result =
      await publicClient.multicall({
        allowFailure: true,
        contracts,
      });

    return result
      .filter(
        (item) =>
          item.status === "success" &&
          item.result &&
          item.result !== ZERO_ADDRESS
      )
      .map(
        (item) =>
          item.result as Address
      );

  } catch (error) {
    console.error(
      "[PoolFactory] getAllPairs",
      error
    );

    return [];
  }
}

/* ============================================================
   CHECK EXISTS
============================================================ */

export async function poolExists(
  params: GetPoolAddressParams
): Promise<boolean> {
  const pair =
    await getPoolAddress(params);

  return pair !== null;
}

/* ============================================================
   GET FACTORY INFO
============================================================ */

export async function getFactoryInfo({
  publicClient,
  factoryAddress,
}: FactoryParams) {
  try {
    const result =
      await publicClient.multicall({
        allowFailure: true,
        contracts: [
          {
            address: factoryAddress,
            abi: FACTORY_ABI,
            functionName: "feeTo",
          },
          {
            address: factoryAddress,
            abi: FACTORY_ABI,
            functionName: "feeToSetter",
          },
          {
            address: factoryAddress,
            abi: FACTORY_ABI,
            functionName:
              "allPairsLength",
          },
        ],
      });

    return {
      feeTo:
        result[0].status ===
        "success"
          ? (result[0]
              .result as Address)
          : ZERO_ADDRESS,

      feeToSetter:
        result[1].status ===
        "success"
          ? (result[1]
              .result as Address)
          : ZERO_ADDRESS,

      totalPairs:
        result[2].status ===
        "success"
          ? Number(result[2].result)
          : 0,
    };
  } catch (error) {
    console.error(
      "[PoolFactory] getFactoryInfo",
      error
    );

    return {
      feeTo: ZERO_ADDRESS,
      feeToSetter: ZERO_ADDRESS,
      totalPairs: 0,
    };
  }
}

/* ============================================================
   EXPORT
============================================================ */

export const PoolFactoryService = {
  getPoolAddress,
  getPoolAddresses,
  getPairByIndex,
  getAllPairsLength,
  getAllPairs,
  poolExists,
  getFactoryInfo,
  clearFactoryCache,
};