import type { Abi } from "viem";

export const FACTORY_ABI = [
  /* ============================================================
   * EVENTS
   * ========================================================== */

  {
    type: "event",
    name: "PairCreated",
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "token0",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "token1",
        type: "address",
      },
      {
        indexed: false,
        internalType: "address",
        name: "pair",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
  },

  /* ============================================================
   * READ FUNCTIONS
   * ========================================================== */

  {
    type: "function",
    name: "allPairs",
    stateMutability: "view",
    inputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
  },

  {
    type: "function",
    name: "allPairsLength",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
  },

  {
    type: "function",
    name: "getPair",
    stateMutability: "view",
    inputs: [
      {
        internalType: "address",
        name: "tokenA",
        type: "address",
      },
      {
        internalType: "address",
        name: "tokenB",
        type: "address",
      },
    ],
    outputs: [
      {
        internalType: "address",
        name: "pair",
        type: "address",
      },
    ],
  },

  {
    type: "function",
    name: "feeTo",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
  },

  {
    type: "function",
    name: "feeToSetter",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
  },

  /* ============================================================
   * WRITE FUNCTIONS
   * ========================================================== */

  {
    type: "function",
    name: "createPair",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "address",
        name: "tokenA",
        type: "address",
      },
      {
        internalType: "address",
        name: "tokenB",
        type: "address",
      },
    ],
    outputs: [
      {
        internalType: "address",
        name: "pair",
        type: "address",
      },
    ],
  },

  {
    type: "function",
    name: "setFeeTo",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "address",
        name: "_feeTo",
        type: "address",
      },
    ],
    outputs: [],
  },

  {
    type: "function",
    name: "setFeeToSetter",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "address",
        name: "_feeToSetter",
        type: "address",
      },
    ],
    outputs: [],
  },
] as const satisfies Abi;