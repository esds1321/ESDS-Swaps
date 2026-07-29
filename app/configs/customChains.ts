import type { Chain } from "viem";

export const berachain = {
  id: 80094,
  name: "Berachain",
  nativeCurrency: {
    name: "BERA",
    symbol: "BERA",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.berachain.com"],
    },
    public: {
      http: ["https://rpc.berachain.com"],
    },
  },
  blockExplorers: {
    default: {
      name: "Berascan",
      url: "https://berascan.com",
    },
  },
} satisfies Chain;

export const unichain = {
  id: 130,
  name: "Unichain",
  
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://mainnet.unichain.org"],
    },
    public: {
      http: ["https://mainnet.unichain.org"],
    },
  },
  blockExplorers: {
    default: {
      name: "Uniscan",
      url: "https://uniscan.xyz",
    },
  },
} satisfies Chain;

export const ink = {
  id: 57073,
  name: "Ink",

  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc-gel.inkonchain.com"],
    },
    public: {
      http: ["https://rpc-gel.inkonchain.com"],
    },
  },
  blockExplorers: {
    default: {
      name: "Ink Explorer",
      url: "https://explorer.inkonchain.com",
    },
  },
} satisfies Chain;

export const worldChain = {
  id: 480,
  name: "World Chain",
 
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://worldchain-mainnet.g.alchemy.com/public"],
    },
    public: {
      http: ["https://worldchain-mainnet.g.alchemy.com/public"],
    },
  },
  blockExplorers: {
    default: {
      name: "WorldScan",
      url: "https://worldscan.org",
    },
  },
} satisfies Chain;

export const soneium = {
  id: 1868,
  name: "Soneium",

  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.soneium.org"],
    },
    public: {
      http: ["https://rpc.soneium.org"],
    },
  },
  blockExplorers: {
    default: {
      name: "Soneium Explorer",
      url: "https://soneium.blockscout.com",
    },
  },
} satisfies Chain;

export const hyperEVM = {
  id: 999,
  name: "HyperEVM",

  nativeCurrency: {
    name: "HYPE",
    symbol: "HYPE",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.hyperliquid.xyz/evm"],
    },
    public: {
      http: ["https://rpc.hyperliquid.xyz/evm"],
    },
  },
  blockExplorers: {
    default: {
      name: "Hyper Explorer",
      url: "https://explorer.hyperliquid.xyz",
    },
  },
} satisfies Chain;

export const robinhoodChain = {
  id: 4663,
  name: "Robinhood Chain",

  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },

  rpcUrls: {
    default: {
      http: [
        "https://rpc.mainnet.chain.robinhood.com",
      ],
    },

    public: {
      http: [
        "https://rpc.mainnet.chain.robinhood.com",
      ],
    },
  },

  blockExplorers: {
    default: {
      name: "Robinhood Explorer",
      url: "https://robinhoodchain.blockscout.com",
    },
  },
} satisfies Chain;