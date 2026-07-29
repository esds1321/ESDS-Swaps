import type {
  AdvancedRoutesRequest,
  AdvancedRoutesResponse,
  ChainsResponse,
  EndpointDefinition,
  GetTokenOptions,
  PopulateStepTransactionRequest,
  PopulateStepTransactionResponse,
  PricesResponse,
  QuoteRequest,
  QuoteResponse,
  Token,
  TokensResponse,
  ToolsResponse,
} from "./types";

/* -------------------------------------------------------------------------- */
/* Delora Registry                                                            */
/* -------------------------------------------------------------------------- */

export const DeloraRegistry = {
  getChains: {
    name: "getChains",
    method: "GET",
    path: "/chains", // Prefix /v1/ dihapus
    description: "Get all supported blockchain networks.",
    parameters: {},
    required: [],
  } satisfies EndpointDefinition<void, ChainsResponse>,

  getTools: {
    name: "getTools",
    method: "GET",
    path: "/tools", // Prefix /v1/ dihapus
    description: "Get supported bridge and DEX tools.",
    parameters: {},
    required: [],
  } satisfies EndpointDefinition<void, ToolsResponse>,

  getPrices: {
    name: "getPrices",
    method: "GET",
    path: "/prices", // Prefix /v1/ dihapus
    description: "Get latest token prices.",
    parameters: {},
    required: [],
  } satisfies EndpointDefinition<void, PricesResponse>,

  getTokens: {
    name: "getTokens",
    method: "GET",
    path: "/tokens", // Prefix /v1/ dihapus
    description: "Get tokens for a blockchain.",
    parameters: {
      chainId: { type: "number", description: "Blockchain chain id." },
    },
    required: [],
  } satisfies EndpointDefinition<{ chainId?: number }, TokensResponse>,

  getToken: {
    name: "getToken",
    method: "GET",
    path: "/token", // Prefix /v1/ dihapus
    description: "Get a single token.",
    parameters: {
      chainId: { type: "number" },
      symbol: { type: "string" },
      address: { type: "string" },
    },
    required: [],
  } satisfies EndpointDefinition<GetTokenOptions, Token>,

  getQuote: {
    name: "getQuote",
    method: "GET",
    path: "/quote", // Prefix /v1/ dihapus
    description: "Generate swap quote.",
    parameters: {
      fromChainId: { type: "number" },
      toChainId: { type: "number" },
      fromToken: { type: "string" },
      toToken: { type: "string" },
      amount: { type: "string" },
      fromAddress: { type: "string" },
      toAddress: { type: "string" },
    },
    required: [
      "fromChainId",
      "toChainId",
      "fromToken",
      "toToken",
      "amount",
      "fromAddress",
      "toAddress",
    ],
  } satisfies EndpointDefinition<QuoteRequest, QuoteResponse>,

  getAdvancedRoutes: {
    name: "getAdvancedRoutes",
    method: "POST",
    path: "/advanced/routes", // Prefix /v1/ dihapus
    description: "Generate advanced routing.",
    parameters: {},
    required: [],
  } satisfies EndpointDefinition<AdvancedRoutesRequest, AdvancedRoutesResponse>,

  populateStepTransaction: {
    name: "populateStepTransaction",
    method: "POST",
    path: "/advanced/stepTransaction", // Prefix /v1/ dihapus
    description: "Populate transaction before signing.",
    parameters: {},
    required: [],
  } satisfies EndpointDefinition<PopulateStepTransactionRequest, PopulateStepTransactionResponse>,

  // 🌟 ENDPOINT BARU: Menarik saldo dompet multi-chain dari Delora
  getBalances: {
    name: "getBalances",
    method: "GET",
    path: "/balances",
    description: "Get wallet token balances across all chains.",
    parameters: {
      address: { type: "string", description: "The wallet address to check." },
    },
    required: ["address"],
  } satisfies EndpointDefinition<{ address: string }, any>,
} as const;

export type Registry = typeof DeloraRegistry;
export type RegistryKey = keyof Registry;