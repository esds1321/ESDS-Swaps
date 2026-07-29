export const routerV2Abi = [
  /* ==========================================================
     ADD LIQUIDITY
  ========================================================== */

  {
    type: "function",
    stateMutability: "nonpayable",
    name: "addLiquidity",

    inputs: [
      {
        name: "tokenA",
        type: "address",
      },
      {
        name: "tokenB",
        type: "address",
      },
      {
        name: "amountADesired",
        type: "uint256",
      },
      {
        name: "amountBDesired",
        type: "uint256",
      },
      {
        name: "amountAMin",
        type: "uint256",
      },
      {
        name: "amountBMin",
        type: "uint256",
      },
      {
        name: "to",
        type: "address",
      },
      {
        name: "deadline",
        type: "uint256",
      },
    ],

    outputs: [
      {
        name: "amountA",
        type: "uint256",
      },
      {
        name: "amountB",
        type: "uint256",
      },
      {
        name: "liquidity",
        type: "uint256",
      },
    ],
  },

  /* ==========================================================
     REMOVE LIQUIDITY
  ========================================================== */

  {
    type: "function",
    stateMutability: "nonpayable",
    name: "removeLiquidity",

    inputs: [
      {
        name: "tokenA",
        type: "address",
      },
      {
        name: "tokenB",
        type: "address",
      },
      {
        name: "liquidity",
        type: "uint256",
      },
      {
        name: "amountAMin",
        type: "uint256",
      },
      {
        name: "amountBMin",
        type: "uint256",
      },
      {
        name: "to",
        type: "address",
      },
      {
        name: "deadline",
        type: "uint256",
      },
    ],

    outputs: [
      {
        name: "amountA",
        type: "uint256",
      },
      {
        name: "amountB",
        type: "uint256",
      },
    ],
  },

  /* ==========================================================
     FACTORY
  ========================================================== */

  {
    type: "function",
    stateMutability: "view",
    name: "factory",

    inputs: [],

    outputs: [
      {
        name: "",
        type: "address",
      },
    ],
  },

  /* ==========================================================
     WETH / WNATIVE
  ========================================================== */

  {
    type: "function",
    stateMutability: "view",
    name: "WETH",

    inputs: [],

    outputs: [
      {
        name: "",
        type: "address",
      },
    ],
  },

  /* ==========================================================
     QUOTE
  ========================================================== */

  {
    type: "function",
    stateMutability: "pure",
    name: "quote",

    inputs: [
      {
        name: "amountA",
        type: "uint256",
      },
      {
        name: "reserveA",
        type: "uint256",
      },
      {
        name: "reserveB",
        type: "uint256",
      },
    ],

    outputs: [
      {
        name: "amountB",
        type: "uint256",
      },
    ],
  },

  /* ==========================================================
     GET AMOUNTS OUT
  ========================================================== */

  {
    type: "function",
    stateMutability: "view",
    name: "getAmountsOut",

    inputs: [
      {
        name: "amountIn",
        type: "uint256",
      },
      {
        name: "path",
        type: "address[]",
      },
    ],

    outputs: [
      {
        name: "amounts",
        type: "uint256[]",
      },
    ],
  },

  /* ==========================================================
     GET AMOUNTS IN
  ========================================================== */

  {
    type: "function",
    stateMutability: "view",
    name: "getAmountsIn",

    inputs: [
      {
        name: "amountOut",
        type: "uint256",
      },
      {
        name: "path",
        type: "address[]",
      },
    ],

    outputs: [
      {
        name: "amounts",
        type: "uint256[]",
      },
    ],
  },
] as const;