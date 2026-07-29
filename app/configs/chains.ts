import { ChainInfo } from "@/app/types/chain";

export const CHAINS: ChainInfo[] = [
  {
    id: 1,
    name: "Ethereum",
    shortName: "ETH",
    symbol: "ETH",

    explorer: "https://etherscan.io",

    rpc:
      process.env.NEXT_PUBLIC_MAINNET_RPC ??
      "https://ethereum-rpc.publicnode.com",

    logo:
      "/chains/ethereum.svg",

    color: "#627EEA",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  {
    id: 8453,
    name: "Base",
    shortName: "BASE",
    symbol: "ETH",

    explorer: "https://basescan.org",

    rpc:
      process.env.NEXT_PUBLIC_BASE_RPC ??
      "https://mainnet.base.org",

    logo:
      "/chains/base.svg",

    color: "#0052FF",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  {
    id: 56,
    name: "BNB Chain",
    shortName: "BNB",
    symbol: "BNB",

    explorer: "https://bscscan.com",

    rpc:
      process.env.NEXT_PUBLIC_BSC_RPC ??
      "https://bsc-dataseed.binance.org",

    logo:
      "/chains/bnb.svg",

    color: "#F3BA2F",

    coingeckoId: "binancecoin",

    nativeCurrency: {
      name: "BNB",
      symbol: "BNB",
      decimals: 18,
    },
  },

  {
    id: 42161,
    name: "Arbitrum One",
    shortName: "ARB",
    symbol: "ETH",

    explorer: "https://arbiscan.io",

    rpc:
      process.env.NEXT_PUBLIC_ARBITRUM_RPC ??
      "https://arb1.arbitrum.io/rpc",

    logo:
      "/chains/arbitrum.svg",

    color: "#28A0F0",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  {
    id: 137,
    name: "Polygon",
    shortName: "POL",
    symbol: "POL",

    explorer: "https://polygonscan.com",

    rpc:
      process.env.NEXT_PUBLIC_POLYGON_RPC ??
      "https://polygon-rpc.com",

    logo:
      "/chains/polygon.svg",

    color: "#8247E5",

    coingeckoId: "polygon-ecosystem-token",

    nativeCurrency: {
      name: "POL",
      symbol: "POL",
      decimals: 18,
    },
  },

    // =====================================================
  // Optimism
  // =====================================================

  {
    id: 10,
    name: "Optimism",
    shortName: "OP",
    symbol: "ETH",

    explorer: "https://optimistic.etherscan.io",

    rpc:
      process.env.NEXT_PUBLIC_OPTIMISM_RPC ??
      "https://mainnet.optimism.io",

    logo: "/chains/optimism.svg",

    color: "#FF0420",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  // =====================================================
  // Avalanche
  // =====================================================

  {
    id: 43114,
    name: "Avalanche",
    shortName: "AVAX",
    symbol: "AVAX",

    explorer: "https://snowtrace.io",

    rpc:
      process.env.NEXT_PUBLIC_AVALANCHE_RPC ??
      "https://api.avax.network/ext/bc/C/rpc",

    logo: "/chains/Avalance.png",

    color: "#E84142",

    coingeckoId: "avalanche-2",

    nativeCurrency: {
      name: "Avalanche",
      symbol: "AVAX",
      decimals: 18,
    },
  },

  // =====================================================
  // Berachain
  // =====================================================

  {
    id: 80094,
    name: "Berachain",
    shortName: "BERA",
    symbol: "BERA",

    explorer: "https://berascan.com",

    rpc:
      process.env.NEXT_PUBLIC_BERACHAIN_RPC ??
      "https://rpc.berachain.com",

    logo: "/chains/Berachain.png",

    color: "#F6B73C",

    coingeckoId: "berachain",

    nativeCurrency: {
      name: "BERA",
      symbol: "BERA",
      decimals: 18,
    },
  },

  // =====================================================
  // Unichain
  // =====================================================

  {
    id: 130,
    name: "Unichain",
    shortName: "UNI",
    symbol: "ETH",

    explorer: "https://uniscan.xyz",

    rpc:
      process.env.NEXT_PUBLIC_UNICHAIN_RPC ??
      "https://mainnet.unichain.org",

    logo: "/chains/Unichain.svg",

    color: "#FF007A",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  // =====================================================
  // Ink
  // =====================================================

  {
    id: 57073,
    name: "Ink",
    shortName: "INK",
    symbol: "ETH",

    explorer: "https://explorer.inkonchain.com",

    rpc:
      process.env.NEXT_PUBLIC_INK_RPC ??
      "https://rpc-gel.inkonchain.com",

    logo: "/chains/ink.svg",

    color: "#111111",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  // =====================================================
  // World Chain
  // =====================================================

  {
    id: 480,
    name: "World Chain",
    shortName: "WORLD",
    symbol: "ETH",

    explorer: "https://worldscan.org",

    rpc:
      process.env.NEXT_PUBLIC_WORLDCHAIN_RPC ??
      "https://worldchain-mainnet.g.alchemy.com/public",

    logo: "/chains/WorldChains.svg",

    color: "#222222",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  // =====================================================
  // Soneium
  // =====================================================

  {
    id: 1868,
    name: "Soneium",
    shortName: "SONY",
    symbol: "ETH",

    explorer: "https://soneium.blockscout.com",

    rpc:
      process.env.NEXT_PUBLIC_SONEIUM_RPC ??
      "https://rpc.soneium.org",

    logo: "/chains/SoeniumPurple.svg",

    color: "#4E5FFF",

    coingeckoId: "ethereum",

    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },

  // =====================================================
  // HyperEVM
  // =====================================================

  {
    id: 999,
    name: "HyperEVM",
    shortName: "HYPE",
    symbol: "HYPE",

    explorer: "https://explorer.hyperliquid.xyz",

    rpc:
      process.env.NEXT_PUBLIC_HYPEREVM_RPC ??
      "https://rpc.hyperliquid.xyz/evm",

    logo: "/chains/Hyperliquid.svg",

    color: "#14D9D9",

    coingeckoId: "hyperliquid",

    nativeCurrency: {
      name: "HYPE",
      symbol: "HYPE",
      decimals: 18,
    },
  },

  // =====================================================
  // RobinHood
  // =====================================================

{
  id: 4663,
  name: "Robinhood",
  shortName: "RH",
  symbol: "ETH",

  explorer:
    "https://robinhoodchain.blockscout.com",

  rpc:
    process.env.NEXT_PUBLIC_ROBINHOOD_RPC ??
    "https://rpc.mainnet.chain.robinhood.com",

  logo: "/chains/robinhood.svg",

  color: "#00C805",

  coingeckoId: "ethereum",

  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
},
];

/* -------------------------------------------------- */

export function getChainById(
  chainId: number
): ChainInfo | undefined {
  return CHAINS.find(
    (chain) => chain.id === chainId
  );
}

export function getExplorerUrl(
  chainId: number
): string {
  return (
    getChainById(chainId)?.explorer ??
    ""
  );
}

export function getChainLogo(
  chainId: number
): string {
  return (
    getChainById(chainId)?.logo ??
    "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png"
  );
}

export function getChainColor(
  chainId: number
): string {
  return (
    getChainById(chainId)?.color ??
    "#64748b"
  );
}

export function getChainName(
  chainId: number
): string {
  return (
    getChainById(chainId)?.name ??
    "Unknown"
  );
}

export function getShortChainName(
  chainId: number
): string {
  return (
    getChainById(chainId)?.shortName ??
    "Unknown"
  );
}

export function getNativeSymbol(
  chainId: number
): string {
  return (
    getChainById(chainId)
      ?.nativeCurrency.symbol ??
    ""
  );
}

export function isSupportedChain(
  chainId: number
): boolean {
  return CHAINS.some(
    (chain) => chain.id === chainId
  );
}