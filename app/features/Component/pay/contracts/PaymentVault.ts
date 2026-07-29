import { Address } from "viem";

export const PaymentVaultAddress =
  process.env.NEXT_PUBLIC_PAYMENT_VAULT as Address;

export const PaymentVaultABI = [
  {
    type: "function",
    name: "pay",

    stateMutability: "nonpayable",

    inputs: [
      {
        name: "invoiceId",
        type: "string",
      },
      {
        name: "merchant",
        type: "address",
      },
      {
        name: "token",
        type: "address",
      },
      {
        name: "amount",
        type: "uint256",
      },
    ],

    outputs: [],
  },

  {
    type: "function",
    name: "withdraw",

    stateMutability: "nonpayable",

    inputs: [
      {
        name: "token",
        type: "address",
      },
    ],

    outputs: [],
  },

  {
    type: "function",
    name: "owner",

    stateMutability: "view",

    inputs: [],

    outputs: [
      {
        type: "address",
      },
    ],
  },

  {
    type: "event",

    name: "PaymentReceived",

    inputs: [
      {
        indexed: true,

        name: "payer",

        type: "address",
      },

      {
        indexed: true,

        name: "merchant",

        type: "address",
      },

      {
        indexed: false,

        name: "amount",

        type: "uint256",
      },

      {
        indexed: false,

        name: "invoiceId",

        type: "string",
      },
    ],
  },
] as const;