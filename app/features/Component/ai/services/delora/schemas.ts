/* -------------------------------------------------------------------------- */
/* Gemini Tool Schemas                            */
/* -------------------------------------------------------------------------- */

export const ToolSchemas = [
  {
    name: "getChains",

    description:
      "Get all supported blockchain networks.",

    parameters: {
      type: "object",

      properties: {},

      required: [],
    },
  },

  {
    name: "getTools",

    description:
      "Get all supported bridges, DEXs and protocols.",

    parameters: {
      type: "object",

      properties: {},

      required: [],
    },
  },

  {
    name: "getPrices",

    description:
      "Get token prices.",

    parameters: {
      type: "object",

      properties: {},

      required: [],
    },
  },

  {
    name: "getTokens",

    description:
      "Get tokens on a blockchain.",

    parameters: {
      type: "object",

      properties: {
        chainId: {
          type: "number",
          description: "Blockchain chain id",
        },
      },

      required: [],
    },
  },

  {
    name: "getToken",

    description:
      "Get information about a token.",

    parameters: {
      type: "object",

      properties: {
        chainId: {
          type: "number",
        },

        symbol: {
          type: "string",
        },

        address: {
          type: "string",
        },
      },

      required: [],
    },
  },

  {
    name: "getQuote",

    description:
      "Get swap quote between two tokens.",

    parameters: {
      type: "object",

      properties: {
        fromChainId: {
          type: "number",
        },

        toChainId: {
          type: "number",
        },

        fromToken: {
          type: "string",
        },

        toToken: {
          type: "string",
        },

        amount: {
          type: "string",
        },

        fromAddress: {
          type: "string",
        },

        toAddress: {
          type: "string",
        },
      },

      required: [
        "fromChainId",
        "toChainId",
        "fromToken",
        "toToken",
        "amount",
      ],
    },
  },

  {
    name: "getAdvancedRoutes",

    description:
      "Get advanced routing information.",

    parameters: {
      type: "object",

      properties: {},

      required: [],
    },
  },

  {
    name: "populateStepTransaction",

    description:
      "Populate transaction data for execution.",

    parameters: {
      type: "object",

      properties: {},

      required: [],
    },
  },

  // 🌟 TOOL BARU: Didaftarkan agar LLM tahu cara memanggil modul saldo wallet
  {
    name: "getBalances",

    description:
      "Get wallet token balances across all supported blockchains.",

    parameters: {
      type: "object",

      properties: {
        address: {
          type: "string",
          description: "The EVM wallet address (0x...) to fetch balances for.",
        },
      },

      required: [
        "address",
      ],
    },
  },
] as const;

export type ToolSchema =
  (typeof ToolSchemas)[number];