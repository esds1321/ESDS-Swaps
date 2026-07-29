import type { Address } from "viem";

import type {
  DexScreenerResponse,
  RealtimePoolData,
} from "../types/realtime";

import { mapDexPair } from "./realtimeMapper";

const API =
  "https://api.dexscreener.com/latest/dex/pairs";

/* ============================================================
   CACHE
============================================================ */

const cache = new Map<
  string,
  RealtimePoolData
>();

const CACHE_TIME = 8000;

const cacheTimestamp = new Map<
  string,
  number
>();

/* ============================================================
   SINGLE
============================================================ */

export async function fetchRealtimePool(
  chain: string,
  pair: Address,
): Promise<RealtimePoolData | null> {

  const key = `${chain}:${pair.toLowerCase()}`;

  const time = cacheTimestamp.get(key);

  if (
    time &&
    Date.now() - time < CACHE_TIME
  ) {
    return cache.get(key) ?? null;
  }

  const pools =
    await fetchRealtimePools(
      chain,
      [pair],
    );

  return pools[0] ?? null;
}

/* ============================================================
   MULTI
============================================================ */

export async function fetchRealtimePools(
  chain: string,
  pairAddresses: Address[],
): Promise<RealtimePoolData[]> {

  if (pairAddresses.length === 0) {
    return [];
  }

  const result: RealtimePoolData[] = [];

  const needFetch: Address[] = [];

  for (const pair of pairAddresses) {

    const key =
      `${chain}:${pair.toLowerCase()}`;

    const time =
      cacheTimestamp.get(key);

    if (
      time &&
      Date.now() - time < CACHE_TIME
    ) {
      const item = cache.get(key);

      if (item) {
        result.push(item);
      }

      continue;
    }

    needFetch.push(pair);
  }

  if (needFetch.length === 0) {
    return result;
  }

  /*
      DexScreener maksimal ±30 pair sekali request
  */

  const CHUNK = 30;

  const requests: Promise<Response>[] = [];

  for (
    let i = 0;
    i < needFetch.length;
    i += CHUNK
  ) {

    const chunk =
      needFetch
        .slice(i, i + CHUNK)
        .join(",");

    requests.push(

      fetch(
        `${API}/${chain}/${chunk}`,
        {
          cache: "no-store",
        },
      )

    );
  }

  const responses =
    await Promise.all(requests);

  for (const response of responses) {

    if (!response.ok) {
      continue;
    }

    const json =
      (await response.json()) as DexScreenerResponse;

    if (!json.pairs) {
      continue;
    }

    for (const pair of json.pairs) {

      const mapped =
        mapDexPair(pair);

      const key =
        `${chain}:${mapped.pairAddress.toLowerCase()}`;

      cache.set(key, mapped);

      cacheTimestamp.set(
        key,
        Date.now(),
      );

      result.push(mapped);
    }
  }

  return result;
}

/* ============================================================
   REFRESH
============================================================ */

export async function refreshRealtimePool(
  chain: string,
  pair: Address,
) {

  cache.delete(
    `${chain}:${pair.toLowerCase()}`
  );

  cacheTimestamp.delete(
    `${chain}:${pair.toLowerCase()}`
  );

  return fetchRealtimePool(
    chain,
    pair,
  );
}

export async function refreshRealtimePools(
  chain: string,
  pairs: Address[],
) {

  for (const pair of pairs) {

    cache.delete(
      `${chain}:${pair.toLowerCase()}`
    );

    cacheTimestamp.delete(
      `${chain}:${pair.toLowerCase()}`
    );

  }

  return fetchRealtimePools(
    chain,
    pairs,
  );
}