export const merchantABI = [
  // ============================================================
  // Register Merchant
  // ============================================================

  {
    type: "function",

    stateMutability: "nonpayable",

    name: "registerMerchant",

    inputs: [
      {
        name: "wallet",
        type: "address",
      },
      {
        name: "name",
        type: "string",
      },
      {
        name: "category",
        type: "string",
      },
      {
        name: "metadataURI",
        type: "string",
      },
    ],

    outputs: [],
  },

  // ============================================================
  // Update Merchant
  // ============================================================

  {
    type: "function",

    stateMutability: "nonpayable",

    name: "updateMerchant",

    inputs: [
      {
        name: "name",
        type: "string",
      },
      {
        name: "category",
        type: "string",
      },
      {
        name: "metadataURI",
        type: "string",
      },
    ],

    outputs: [],
  },

  // ============================================================
  // Verification
  // ============================================================

  {
    type: "function",

    stateMutability: "nonpayable",

    name: "setVerified",

    inputs: [
      {
        name: "wallet",
        type: "address",
      },
      {
        name: "verified",
        type: "bool",
      },
    ],

    outputs: [],
  },

  // ============================================================
  // Read
  // ============================================================

  {
    type: "function",

    stateMutability: "view",

    name: "isMerchant",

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

    stateMutability: "view",

    name: "isVerified",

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

    stateMutability: "view",

    name: "getMerchant",

    inputs: [
      {
        name: "wallet",
        type: "address",
      },
    ],

    outputs: [
      {
        name: "name",
        type: "string",
      },
      {
        name: "category",
        type: "string",
      },
      {
        name: "metadataURI",
        type: "string",
      },
      {
        name: "verified",
        type: "bool",
      },
    ],
  },

  // ============================================================
  // Events
  // ============================================================

  {
    type: "event",

    anonymous: false,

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
      {
        indexed: false,
        name: "category",
        type: "string",
      },
    ],
  },

  {
    type: "event",

    anonymous: false,

    name: "MerchantUpdated",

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
      {
        indexed: false,
        name: "category",
        type: "string",
      },
    ],
  },

  {
    type: "event",

    anonymous: false,

    name: "MerchantVerified",

    inputs: [
      {
        indexed: true,
        name: "wallet",
        type: "address",
      },
      {
        indexed: false,
        name: "verified",
        type: "bool",
      },
    ],
  },
] as const;