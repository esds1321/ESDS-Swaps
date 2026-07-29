export const paymentABI = [
  // ============================================================
  // Payment
  // ============================================================

  {
    type: "function",
    stateMutability: "nonpayable",

    name: "pay",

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

  // ============================================================
  // Withdraw
  // ============================================================

  {
    type: "function",
    stateMutability: "nonpayable",

    name: "withdraw",

    inputs: [
      {
        name: "token",
        type: "address",
      },
    ],

    outputs: [],
  },

  // ============================================================
  // Invoice
  // ============================================================

  {
    type: "function",
    stateMutability: "view",

    name: "isInvoicePaid",

    inputs: [
      {
        name: "invoiceId",
        type: "string",
      },
    ],

    outputs: [
      {
        type: "bool",
      },
    ],
  },

  // ============================================================
  // Owner
  // ============================================================

  {
    type: "function",
    stateMutability: "view",

    name: "owner",

    inputs: [],

    outputs: [
      {
        type: "address",
      },
    ],
  },

  // ============================================================
  // Events
  // ============================================================

  {
    type: "event",

    name: "PaymentReceived",

    anonymous: false,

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
        name: "token",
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

  {
    type: "event",

    name: "Withdraw",

    anonymous: false,

    inputs: [
      {
        indexed: true,
        name: "merchant",
        type: "address",
      },

      {
        indexed: false,
        name: "token",
        type: "address",
      },

      {
        indexed: false,
        name: "amount",
        type: "uint256",
      },
    ],
  },
] as const;