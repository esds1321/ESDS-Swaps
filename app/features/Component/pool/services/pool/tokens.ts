import { Address, PublicClient } from "viem";

export const ERC20_ABI = [
  {
    type: "function",
    stateMutability: "view",
    name: "name",
    inputs: [],
    outputs: [{ type: "string" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "symbol",
    inputs: [],
    outputs: [{ type: "string" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "decimals",
    inputs: [],
    outputs: [{ type: "uint8" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "totalSupply",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
] as const;


/* ============================================================
   CACHE
============================================================ */

const tokenCache = new Map<string, TokenMetadata>();

const pendingRequests = new Map<
  string,
  Promise<TokenMetadata>
>();

export function clearTokenCache() {
  tokenCache.clear();
  pendingRequests.clear();
}
/* ============================================================
   TYPES
============================================================ */

export interface TokenMetadata {
  address: Address;

  name: string;

  symbol: string;

  decimals: number;

  totalSupply?: bigint;

  logoURI?: string;

  chainId?: number;

  isNative?: boolean;
}

/* ============================================================
   FETCH TOKEN METADATA
============================================================ */

export async function fetchTokenMetadata(
  publicClient: PublicClient,
  address: Address,
): Promise<TokenMetadata> {

  const key =
    `${publicClient.chain?.id ?? 0}:${address}`;

  /* ==========================
     MEMORY CACHE
  ========================== */

  const cached = tokenCache.get(key);

  if (cached) {
    return cached;
  }

  /* ==========================
     PENDING REQUEST CACHE
  ========================== */

  const pending = pendingRequests.get(key);

  if (pending) {
    return pending;
  }

  const request = (async (): Promise<TokenMetadata> => {
    try {
      const [name, symbol, decimals, totalSupply] =
        await Promise.all([
          publicClient
            .readContract({
              address,
              abi: ERC20_ABI,
              functionName: "name",
            })
            .catch(() => "Unknown Token"),

          publicClient
            .readContract({
              address,
              abi: ERC20_ABI,
              functionName: "symbol",
            })
            .catch(() => "UNK"),

          publicClient
            .readContract({
              address,
              abi: ERC20_ABI,
              functionName: "decimals",
            })
            .catch(() => 18),

          publicClient
            .readContract({
              address,
              abi: ERC20_ABI,
              functionName: "totalSupply",
            })
            .catch(() => undefined),
        ]);

      const metadata: TokenMetadata = {
        address,

        name: String(name),

        symbol: String(symbol),

        decimals: Number(decimals),

        totalSupply:
          typeof totalSupply === "bigint"
            ? totalSupply
            : undefined,

        chainId: publicClient.chain?.id,

        isNative: false,
      };

      tokenCache.set(key, metadata);

      return metadata;
    } catch (error) {
      console.error(
        "[Token] fetchTokenMetadata",
        error,
      );

      const fallback: TokenMetadata = {
        address,

        name: "Unknown Token",

        symbol: "UNK",

        decimals: 18,

        totalSupply: undefined,

        chainId: publicClient.chain?.id,

        isNative: false,
      };

      tokenCache.set(key, fallback);

      return fallback;
    } finally {
      pendingRequests.delete(key);
    }
  })();

  pendingRequests.set(key, request);

  return request;
}

/* ============================================================
   VALIDATE TOKEN
============================================================ */

export async function isValidToken(
  publicClient: PublicClient,
  address: Address
): Promise<boolean> {
  try {
    await publicClient.readContract({
      address,
      abi: ERC20_ABI,
      functionName: "decimals",
    });

    return true;
  } catch {
    return false;
  }
}

/* ============================================================
   FETCH MANY TOKENS
============================================================ */

export async function fetchTokensMetadata(
  publicClient: PublicClient,
  addresses: Address[],
): Promise<TokenMetadata[]> {

  const unique = [...new Set(addresses)];

  return Promise.all(
    unique.map((address) =>
      fetchTokenMetadata(publicClient, address),
    ),
  );
}
/* ============================================================
   NATIVE TOKEN
============================================================ */

export function createNativeToken(
  chainId: number,
  symbol: string,
  name: string
): TokenMetadata {
  return {
    address:
      "0x0000000000000000000000000000000000000000",

    symbol,

    name,

    decimals: 18,

    chainId,

    isNative: true,
  };
}

/* ============================================================
   EXPORT
============================================================ */

export const TokenService = {
  fetchTokenMetadata,
  fetchTokensMetadata,
  isValidToken,
  createNativeToken,
  clearTokenCache,
};