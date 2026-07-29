export const AI_PAYMENT_ABI = [
  /* -------------------------------------------------------------------------- */
  /* BUY                                                                         */
  /* -------------------------------------------------------------------------- */

  {
    type: "function",
    name: "buyCredits",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },

  /* -------------------------------------------------------------------------- */
  /* USER                                                                        */
  /* -------------------------------------------------------------------------- */

  {
    type: "function",
    name: "remainingCredits",
    stateMutability: "view",
    inputs: [
      {
        internalType: "address",
        name: "user",
        type: "address",
      },
    ],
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
    name: "getUserInfo",
    stateMutability: "view",
    inputs: [
      {
        internalType: "address",
        name: "user",
        type: "address",
      },
    ],
    outputs: [
      {
        internalType: "tuple",
        name: "",
        components: [
          {
            internalType: "uint256",
            name: "credits",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "totalPurchased",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "totalConsumed",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "totalSpent",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "lastPurchase",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "lastConsume",
            type: "uint256",
          },
        ],
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* PACKAGE                                                                     */
  /* -------------------------------------------------------------------------- */

  {
    type: "function",
    name: "packageInfo",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        internalType: "uint256",
        name: "price",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "credits",
        type: "uint256",
      },
    ],
  },

  {
    type: "function",
    name: "getPackagePrice",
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
    name: "getCreditsPerPackage",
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

  /* -------------------------------------------------------------------------- */
  /* INFO                                                                        */
  /* -------------------------------------------------------------------------- */

  {
    type: "function",
    name: "paymentTokenAddress",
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
    name: "treasuryAddress",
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
    name: "aiSignerAddress",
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
    name: "owner",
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
    name: "paused",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* ADMIN                                                                       */
  /* -------------------------------------------------------------------------- */

  {
    type: "function",
    name: "setAISigner",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "address",
        name: "newSigner",
        type: "address",
      },
    ],
    outputs: [],
  },

  {
    type: "function",
    name: "setPackageInfo",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "uint256",
        name: "newPrice",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "newCredits",
        type: "uint256",
      },
    ],
    outputs: [],
  },

  {
    type: "function",
    name: "setTreasury",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "address",
        name: "newTreasury",
        type: "address",
      },
    ],
    outputs: [],
  },

  {
    type: "function",
    name: "pause",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },

  {
    type: "function",
    name: "unpause",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },

  {
    type: "function",
    name: "consumeCredits",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "address",
        name: "userAddress",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "credits",
        type: "uint256",
      },
    ],
    outputs: [],
  },

  {
    type: "function",
    name: "emergencyWithdraw",
    stateMutability: "nonpayable",
    inputs: [
      {
        internalType: "address",
        name: "token",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
    ],
    outputs: [],
  },

  /* -------------------------------------------------------------------------- */
  /* EVENTS                                                                      */
  /* -------------------------------------------------------------------------- */

  {
    type: "event",
    name: "CreditsPurchased",
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "user",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "amountPaid",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "creditsReceived",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "totalCredits",
        type: "uint256",
      },
    ],
  },

  {
    type: "event",
    name: "CreditsConsumed",
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "user",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "creditsUsed",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "remainingCredits",
        type: "uint256",
      },
    ],
  },

  {
    type: "event",
    name: "AISignerUpdated",
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "oldSigner",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "newSigner",
        type: "address",
      },
    ],
  },

  {
    type: "event",
    name: "TreasuryUpdated",
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "oldTreasury",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "newTreasury",
        type: "address",
      },
    ],
  },

  {
    type: "event",
    name: "EmergencyWithdraw",
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "token",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
    ],
  },
] as const;