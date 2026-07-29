import axios from "axios";
import { formatUnits } from "ethers"; // atau 'viem'

/* -------------------------------------------------------------------------- */
/*                                  TYPES                                     */
/* -------------------------------------------------------------------------- */

export interface MoralisToken {
  id: string;
  chain: string;
  symbol: string;
  name: string;
  amount: number;
  price: number;
  usd_value: number;
  decimals?: number;
  logo_url?: string;
  verified?: boolean;
  possible_spam?: boolean;
}

export interface MoralisProtocol {
  id: string;
  name: string;
  chain: string;
  usd_value: number;
  logo_url?: string;
}

export interface MoralisWallet {
  address: string;
  totalUsd: number;
  chains: string[];
  tokenCount: number;
  protocolCount: number;
  native: {
    chain: string;
    symbol: string;
    balance: number;
    usd: number;
  };
  topTokens: MoralisToken[]; // 5. Khusus untuk AI agar hemat token
  tokens: MoralisToken[];
  protocols: MoralisProtocol[];
}

/* -------------------------------------------------------------------------- */
/*                               API RESPONSES                                */
/* -------------------------------------------------------------------------- */

interface BaseMoralisItem {
  chain?: string;
  chain_name?: string;
  network?: string;
  chainId?: string | number;
  chain_id?: string | number;
}

interface MoralisNetWorthResponse {
  total_networth_usd?: string | number;
  totalNetworthUsd?: string | number;
  total_usd?: string | number;
  totalUsd?: string | number;
}

interface MoralisChainResponse extends BaseMoralisItem {
  name?: string;
  native_balance?: string;
  native_balance_formatted?: string;
  usd_value?: string | number;
  native_token?: {
    symbol?: string;
  };
}

interface MoralisTokenResponse extends BaseMoralisItem {
  token_address?: string;
  address?: string;
  symbol?: string;
  name?: string;
  decimals?: string | number;
  balance?: string;
  balance_formatted?: string;
  balanceFormatted?: string;
  amount?: string | number;
  usd_price?: string | number;
  usdPrice?: string | number;
  price?: string | number;
  usd_value?: string | number;
  usdValue?: string | number;
  verified_contract?: boolean;
  verified?: boolean;
  possible_spam?: boolean;
  logo?: string;
  logo_url?: string;
  thumbnail?: string;
}

interface MoralisDefiResponse extends BaseMoralisItem {
  id?: string;
  protocol_id?: string;
  protocol?: string;
  protocol_name?: string;
  name?: string;
  usd_value?: string | number;
  usdValue?: string | number;
  value_usd?: string | number;
  total_usd?: string | number;
  totalUsd?: string | number;
  logo?: string;
  logo_url?: string;
  image?: string;
  icon?: string;
}

interface ApiResponse<T> {
  result?: T;
  positions?: T;
  active_chains?: T;
}

/* -------------------------------------------------------------------------- */
/*                                 CONFIG                                     */
/* -------------------------------------------------------------------------- */

const API_KEY = process.env.MORALIS_API_KEY;

if (!API_KEY) {
  throw new Error("MORALIS_API_KEY is missing.");
}

const BASE_URL = "https://deep-index.moralis.io/api/v2.2";

export const client = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    accept: "application/json",
    "X-API-Key": API_KEY,
  },
});

/* -------------------------------------------------------------------------- */
/*                                  CACHE                                     */
/* -------------------------------------------------------------------------- */

// 8. Cache dinaikkan menjadi 5 menit untuk efisiensi API
const CACHE_TTL = 5 * 60 * 1000;
const walletCache = new Map<string, { time: number; data: MoralisWallet }>();

/* -------------------------------------------------------------------------- */
/*                                 HELPERS                                    */
/* -------------------------------------------------------------------------- */

// 4. Mapping nama chain yang lebih natural
const CHAIN_NAME: Record<string, string> = {
  eth: "Ethereum",
  bsc: "BNB Chain",
  polygon: "Polygon",
  base: "Base",
  arbitrum: "Arbitrum",
  optimism: "Optimism",
  avalanche: "Avalanche",
  matic: "Polygon",
  linea: "Linea",
  zksync: "zkSync",
};

// 1. Helper tangguh untuk mencari nama chain dan menghindari "unknown"
function resolveChain(item: BaseMoralisItem): string {
  const raw = item.chain ?? item.chain_name ?? item.network ?? item.chainId ?? item.chain_id ?? "";
  return String(raw).trim().toLowerCase();
}

function formatChainName(chain: string): string {
  return CHAIN_NAME[chain] ?? (chain.charAt(0).toUpperCase() + chain.slice(1));
}

export function toNumber(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export function usd(amount: number, price: number): number {
  return Number((amount * price).toFixed(2));
}

function parseBalance(rawBalance: string | number | undefined, decimals: number): number {
  try {
    if (!rawBalance) return 0;
    const formatted = formatUnits(rawBalance.toString(), decimals);
    return toNumber(formatted);
  } catch (error) {
    return 0;
  }
}

async function get<T>(endpoint: string, params?: Record<string, unknown>): Promise<T> {
  const response = await client.get<T>(endpoint, { params });
  return response.data;
}

/* -------------------------------------------------------------------------- */
/*                               NET WORTH                                    */
/* -------------------------------------------------------------------------- */

async function fetchNetWorth(address: string): Promise<number> {
  try {
    const data = await get<MoralisNetWorthResponse>(`/wallets/${address}/net-worth`);
    return Math.max(0, toNumber(data.total_networth_usd ?? data.total_usd ?? 0));
  } catch (error) {
    return 0;
  }
}

/* -------------------------------------------------------------------------- */
/*                                CHAINS & NATIVE                             */
/* -------------------------------------------------------------------------- */

async function fetchChainsAndNative(address: string) {
  const result = {
    activeChains: [] as string[],
    native: { chain: "eth", symbol: "ETH", balance: 0, usd: 0 }
  };

  try {
    const data = await get<ApiResponse<MoralisChainResponse[]> | MoralisChainResponse[]>(`/wallets/${address}/chains`);
    
    const chainsData = Array.isArray(data) ? data : data.active_chains ?? data.result ?? [];
    if (!chainsData || chainsData.length === 0) return result;

    let topNativeUsd = -1;

    chainsData.forEach((c) => {
      const chainName = resolveChain(c);
      if (chainName) {
        result.activeChains.push(chainName);
      }

      const nativeUsd = toNumber(c.usd_value);
      // 7. Ambil native koin murni dari /chains, jangan derive dari list token
      if (nativeUsd > topNativeUsd) {
        topNativeUsd = nativeUsd;
        result.native = {
          chain: chainName,
          symbol: c.native_token?.symbol ?? "ETH",
          balance: toNumber(c.native_balance_formatted ?? 0),
          usd: nativeUsd
        };
      }
    });

    return result;
  } catch (error) {
    return result;
  }
}

function buildChains(
  tokens: MoralisToken[],
  protocols: MoralisProtocol[],
  activeChainsFromApi: string[]
): string[] {
  const chains = new Set<string>(activeChainsFromApi);

  for (const token of tokens) chains.add(token.chain);
  for (const protocol of protocols) chains.add(protocol.chain);

  return [...chains]
    .filter(Boolean)
    .map((c) => formatChainName(c))
    // Hapus duplikat hasil mapping (misal 'polygon' dan 'matic' sama-sama jadi 'Polygon')
    .filter((val, idx, arr) => arr.indexOf(val) === idx) 
    .sort();
}

/* -------------------------------------------------------------------------- */
/*                                 TOKENS                                     */
/* -------------------------------------------------------------------------- */

async function fetchTokens(address: string): Promise<MoralisToken[]> {
  try {
    const data = await get<ApiResponse<MoralisTokenResponse[]> | MoralisTokenResponse[]>(`/wallets/${address}/tokens`);

    const rawTokens = Array.isArray(data) ? data : data.result ?? [];
    if (rawTokens.length === 0) return [];

    const tokens = rawTokens
      .map((token): MoralisToken | null => {
        const chain = resolveChain(token);
        if (!chain) return null; // 1. unknown tidak pernah muncul

        const symbol = token.symbol ?? "";
        const decimals = Number(token.decimals ?? 18);
        const calculatedAmount = parseBalance(token.balance, decimals);

        let amount = toNumber(token.balance_formatted ?? token.amount ?? 0);
        if (amount === 0 && calculatedAmount > 0) amount = calculatedAmount;

        const price = toNumber(token.usd_price ?? token.price ?? 0);
        const usdValue = toNumber(token.usd_value ?? usd(amount, price));

        return {
          id: token.token_address ?? token.address ?? `${chain}:${symbol}`,
          chain,
          symbol,
          name: token.name ?? symbol ?? "",
          amount,
          price,
          usd_value: usdValue,
          decimals,
          verified: Boolean(token.verified_contract ?? token.verified),
          possible_spam: Boolean(token.possible_spam),
          logo_url: token.logo ?? token.logo_url ?? token.thumbnail,
        };
      })
      // 2. Filter super ketat: pastikan bukan spam, punya amount, & bernilai > $0.01 (Hilanglah DOG $0)
      .filter((t): t is MoralisToken => t !== null && t.amount > 0 && t.usd_value >= 0.01 && !t.possible_spam)
      .sort((a, b) => b.usd_value - a.usd_value);

    return tokens;
  } catch (error) {
    return [];
  }
}

/* -------------------------------------------------------------------------- */
/*                             DEFI POSITIONS                                 */
/* -------------------------------------------------------------------------- */

async function fetchDefiPositions(address: string): Promise<MoralisProtocol[]> {
  try {
    const data = await get<ApiResponse<MoralisDefiResponse[]> | MoralisDefiResponse[]>(`/wallets/${address}/defi/positions`);

    const entries = Array.isArray(data) ? data : data.result ?? data.positions ?? [];

    return entries
      .map((item): MoralisProtocol | null => {
        const chain = resolveChain(item);
        if (!chain) return null;

        const name = item.protocol ?? item.protocol_name ?? item.name ?? "Unknown";
        
        return {
          id: item.id ?? item.protocol_id ?? `${chain}:${name}`.toLowerCase(),
          name,
          chain,
          usd_value: toNumber(item.usd_value ?? item.value_usd ?? item.total_usd ?? 0),
          logo_url: item.logo ?? item.logo_url ?? item.image ?? item.icon,
        };
      })
      .filter((p): p is MoralisProtocol => p !== null && p.usd_value >= 0.01)
      .sort((a, b) => b.usd_value - a.usd_value);
  } catch (error) {
    return [];
  }
}

/* -------------------------------------------------------------------------- */
/*                              BUILD WALLET                                  */
/* -------------------------------------------------------------------------- */

export async function getWalletData(address: string): Promise<MoralisWallet> {
  const now = Date.now();
  const cached = walletCache.get(address);

  if (cached && (now - cached.time) < CACHE_TTL) {
    return cached.data;
  }

  const [totalUsd, rawTokens, protocols, chainsAndNative] = await Promise.all([
    fetchNetWorth(address),
    fetchTokens(address),
    fetchDefiPositions(address),
    fetchChainsAndNative(address)
  ]);

  const chains = buildChains(rawTokens, protocols, chainsAndNative.activeChains);

  // 3. Jangan masukkan Native Coin ke dalam daftar Token ERC20
  let filteredTokens = rawTokens.filter(t => {
    const isNative = t.symbol.toUpperCase() === chainsAndNative.native.symbol.toUpperCase() 
                  && t.chain === chainsAndNative.native.chain;
    return !isNative;
  });

  // 6. Jangan kirim token gurem/debu ke AI (Cukup yang > $1 dan maksimal 20)
  filteredTokens = filteredTokens
    .filter(t => t.usd_value >= 1)
    .slice(0, 20);

  // 5. Potong top 5 untuk di-feed ke AI sebagai 'Top Holdings'
  const topTokens = filteredTokens.slice(0, 5);

  const wallet: MoralisWallet = {
    address,
    totalUsd,
    chains,
    tokenCount: rawTokens.length, // Menampilkan total asli untuk statistik
    protocolCount: protocols.length,
    native: chainsAndNative.native,
    topTokens, 
    tokens: filteredTokens,
    protocols,
  };

  walletCache.set(address, { time: now, data: wallet });

  return wallet;
}

export default { getWalletData };