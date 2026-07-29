import { Address } from "viem";

export const MerchantRegistryAddress =
  process.env
    .NEXT_PUBLIC_MERCHANT_REGISTRY as Address;

export const MerchantRegistryABI = [
  {
    type: "function",

    name: "registerMerchant",

    stateMutability: "nonpayable",

    inputs: [
      {
        name: "wallet",

        type: "address",
      },

      {
        name: "name",

        type: "string",
      },
    ],

    outputs: [],
  },

  {
    type: "function",

    name: "isMerchant",

    stateMutability: "view",

    inputs: [
      {
        name: "wallet",

        type: "address",
      },
    ],

    outputs: [
      {
        type: "bool",
      },
    ],
  },

  {
    type: "function",

    name: "merchantName",

    stateMutability: "view",

    inputs: [
      {
        name: "wallet",

        type: "address",
      },
    ],

    outputs: [
      {
        type: "string",
      },
    ],
  },

  {
    type: "event",

    name: "MerchantRegistered",

    inputs: [
      {
        indexed: true,

        name: "wallet",

        type: "address",
      },

      {
        indexed: false,

        name: "name",

        type: "string",
      },
    ],
  },
] as const;