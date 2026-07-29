// app/features/Component/pool/services/pool/pair.abi.ts

export const PAIR_ABI = [
  /* ============================================================
   * ERC20
   * ========================================================== */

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
  {
    type: "function",
    stateMutability: "view",
    name: "balanceOf",
    inputs: [
      {
        name: "owner",
        type: "address",
      },
    ],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "allowance",
    inputs: [
      {
        name: "owner",
        type: "address",
      },
      {
        name: "spender",
        type: "address",
      },
    ],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "approve",
    inputs: [
      {
        name: "spender",
        type: "address",
      },
      {
        name: "amount",
        type: "uint256",
      },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "transfer",
    inputs: [
      {
        name: "to",
        type: "address",
      },
      {
        name: "amount",
        type: "uint256",
      },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "transferFrom",
    inputs: [
      {
        name: "from",
        type: "address",
      },
      {
        name: "to",
        type: "address",
      },
      {
        name: "amount",
        type: "uint256",
      },
    ],
    outputs: [{ type: "bool" }],
  },

  /* ============================================================
   * Pair
   * ========================================================== */

  {
    type: "function",
    stateMutability: "view",
    name: "factory",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "token0",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "token1",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "getReserves",
    inputs: [],
    outputs: [
      {
        name: "_reserve0",
        type: "uint112",
      },
      {
        name: "_reserve1",
        type: "uint112",
      },
      {
        name: "_blockTimestampLast",
        type: "uint32",
      },
    ],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "kLast",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "price0CumulativeLast",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    stateMutability: "view",
    name: "price1CumulativeLast",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },

  /* ============================================================
   * Liquidity
   * ========================================================== */

  {
    type: "function",
    stateMutability: "nonpayable",
    name: "mint",
    inputs: [
      {
        name: "to",
        type: "address",
      },
    ],
    outputs: [
      {
        name: "liquidity",
        type: "uint256",
      },
    ],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "burn",
    inputs: [
      {
        name: "to",
        type: "address",
      },
    ],
    outputs: [
      {
        name: "amount0",
        type: "uint256",
      },
      {
        name: "amount1",
        type: "uint256",
      },
    ],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "swap",
    inputs: [
      {
        name: "amount0Out",
        type: "uint256",
      },
      {
        name: "amount1Out",
        type: "uint256",
      },
      {
        name: "to",
        type: "address",
      },
      {
        name: "data",
        type: "bytes",
      },
    ],
    outputs: [],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "skim",
    inputs: [
      {
        name: "to",
        type: "address",
      },
    ],
    outputs: [],
  },
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "sync",
    inputs: [],
    outputs: [],
  },

  /* ============================================================
   * Events
   * ========================================================== */

  {
    type: "event",
    anonymous: false,
    name: "Mint",
    inputs: [
      {
        indexed: true,
        name: "sender",
        type: "address",
      },
      {
        indexed: false,
        name: "amount0",
        type: "uint256",
      },
      {
        indexed: false,
        name: "amount1",
        type: "uint256",
      },
    ],
  },
  {
    type: "event",
    anonymous: false,
    name: "Burn",
    inputs: [
      {
        indexed: true,
        name: "sender",
        type: "address",
      },
      {
        indexed: false,
        name: "amount0",
        type: "uint256",
      },
      {
        indexed: false,
        name: "amount1",
        type: "uint256",
      },
      {
        indexed: true,
        name: "to",
        type: "address",
      },
    ],
  },
  {
    type: "event",
    anonymous: false,
    name: "Swap",
    inputs: [
      {
        indexed: true,
        name: "sender",
        type: "address",
      },
      {
        indexed: false,
        name: "amount0In",
        type: "uint256",
      },
      {
        indexed: false,
        name: "amount1In",
        type: "uint256",
      },
      {
        indexed: false,
        name: "amount0Out",
        type: "uint256",
      },
      {
        indexed: false,
        name: "amount1Out",
        type: "uint256",
      },
      {
        indexed: true,
        name: "to",
        type: "address",
      },
    ],
  },
  {
    type: "event",
    anonymous: false,
    name: "Sync",
    inputs: [
      {
        indexed: false,
        name: "reserve0",
        type: "uint112",
      },
      {
        indexed: false,
        name: "reserve1",
        type: "uint112",
      },
    ],
  },
  {
    type: "event",
    anonymous: false,
    name: "Approval",
    inputs: [
      {
        indexed: true,
        name: "owner",
        type: "address",
      },
      {
        indexed: true,
        name: "spender",
        type: "address",
      },
      {
        indexed: false,
        name: "value",
        type: "uint256",
      },
    ],
  },
  {
    type: "event",
    anonymous: false,
    name: "Transfer",
    inputs: [
      {
        indexed: true,
        name: "from",
        type: "address",
      },
      {
        indexed: true,
        name: "to",
        type: "address",
      },
      {
        indexed: false,
        name: "value",
        type: "uint256",
      },
    ],
  },
] as const;