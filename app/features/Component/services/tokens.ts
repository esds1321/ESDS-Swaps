import { deloraGet } from "./delora";
import { TokenInfo } from "@/app/types/token";

interface DeloraToken {
  address?: string;
  symbol?: string;
  name?: string;
  decimals?: number;
  chainId?: number;
  coinKey?: string;
  logoURI?: string;
  isNative?: boolean;
}

type TokensResponse = Record<string, DeloraToken[]>;

function normalizeAddress(address: string): `0x${string}` {
  let value = address.trim();

  // Memisahkan prefix aneh seperti "facet_" jika ada
  if (value.includes("_")) {
    value = value.split("_").pop() || value;
  }

  if (!value.startsWith("0x")) {
    throw new Error(`Invalid token address: ${address}`);
  }

  return value.toLowerCase() as `0x${string}`;
}

export async function getTokens(chainId: number): Promise<TokenInfo[]> {
  console.log("CHAIN REQUEST =", chainId);

  try {
    const response = (await deloraGet<TokensResponse>(`/tokens?chains=${chainId}`)) ?? {};

    console.log("========== TOKENS API ==========");
    console.log("Chain:", chainId);
    console.log("Keys:", Object.keys(response));
    console.log("Length:", response[String(chainId)]?.length ?? 0);
    console.log("===============================");

    const rawTokens = response[String(chainId)] ?? [];
    const result: TokenInfo[] = [];

    for (const token of rawTokens) {
      try {
        if (!token.address || !token.symbol || token.decimals == null) {
          continue;
        }

        const address = normalizeAddress(token.address);

        result.push({
          address,
          symbol: token.symbol.toUpperCase(),
          name: token.name ?? token.symbol,
          decimals: Number(token.decimals),
          chainId: Number(token.chainId ?? chainId),
          isNative:
            token.isNative === true ||
            address === "0x0000000000000000000000000000000000000000",
          logoURI: token.logoURI || undefined,
        });
      } catch (err) {
        console.warn("Skip invalid token:", token, err);
      }
    }

    result.sort((a, b) => a.symbol.localeCompare(b.symbol));

    console.log("Mapped:", result.length);

    return result;
  } catch (err) {
    console.error("getTokens failed:", err);
    return [];
  }
}