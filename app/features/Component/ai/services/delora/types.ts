/* -------------------------------------------------------------------------- */
/* Common                                   */
/* -------------------------------------------------------------------------- */

export type Address = `0x${string}`;

export type ChainId = number;

export type Amount = string;

export type HttpMethod =
  | "GET"
  | "POST";

/* -------------------------------------------------------------------------- */
/* Chain                                   */
/* -------------------------------------------------------------------------- */

export interface Chain {
  id: number;

  name: string;

  symbol?: string;

  icon?: string;

  explorer?: string;

  testnet?: boolean;
}

export interface ChainsResponse {
  chains: Chain[];
}

/* -------------------------------------------------------------------------- */
/* Token                                   */
/* -------------------------------------------------------------------------- */

export interface Token {
  chainId: number;

  address: Address;

  symbol: string;

  name: string;

  decimals: number;

  logoURI?: string;

  isNative?: boolean;
}

export interface TokensResponse {
  tokens: Token[];
}

export interface GetTokenOptions {
  chainId?: number;

  symbol?: string;

  address?: Address;
}

/* -------------------------------------------------------------------------- */
/* Balances                                  */
/* -------------------------------------------------------------------------- */

// 🌟 BARU: Definisi koin/token yang ada di dalam dompet pengguna
export interface BalanceItem {
  chainId: number;
  address: Address;
  symbol: string;
  name: string;
  decimals: number;
  balance: string;       // Saldo mentah (raw uint256 dalam bentuk string)
  amount?: string;       // Saldo yang sudah diformat desimalnya (misal: "0.5")
  price?: number;        // Harga token dalam USD saat ini
  value?: number;        // Nilai total portofolio token ini (amount * price) dalam USD
  logoURI?: string;
  [key: string]: unknown; // Menjaga fleksibilitas jika API mengembalikan data tambahan
}

// 🌟 BARU: Struktur response list saldo dari API Delora
export interface BalancesResponse {
  balances: BalanceItem[];
}

/* -------------------------------------------------------------------------- */
/* Price                                   */
/* -------------------------------------------------------------------------- */

export interface TokenPrice {
  chainId: number;

  address: Address;

  price: number;

  currency?: string;
}

export interface PricesResponse {
  prices: TokenPrice[];
}

/* -------------------------------------------------------------------------- */
/* Quote                                   */
/* -------------------------------------------------------------------------- */

export interface QuoteRequest {
  fromChainId: ChainId;

  toChainId: ChainId;

  fromToken: string;

  toToken: string;

  amount: Amount;

  fromAddress: Address;

  toAddress: Address;
}

export interface QuoteResponse {
  route?: unknown;

  estimate?: unknown;

  transaction?: unknown;

  [key: string]: unknown;
}

/* -------------------------------------------------------------------------- */
/* Advanced Route                               */
/* -------------------------------------------------------------------------- */

export interface AdvancedRoutesRequest {
  [key: string]: unknown;
}

export interface RouteStep {
  id?: string;

  type?: string;

  tool?: string;

  chainId?: number;

  protocol?: string;
}

export interface AdvancedRoutesResponse {
  routes?: RouteStep[];

  [key: string]: unknown;
}

/* -------------------------------------------------------------------------- */
/* Populate Transaction                            */
/* -------------------------------------------------------------------------- */

export interface PopulateStepTransactionRequest {
  [key: string]: unknown;
}

export interface PopulateStepTransactionResponse {
  to: Address;

  data: string;

  value: string;

  gasLimit?: string;

  [key: string]: unknown;
}

/* -------------------------------------------------------------------------- */
/* Tool                                    */
/* -------------------------------------------------------------------------- */

export interface DeloraTool {
  id?: string;

  name: string;

  displayName?: string;

  description?: string;
}

export interface ToolsResponse {
  tools: DeloraTool[];
}

/* -------------------------------------------------------------------------- */
/* Registry / Tool Schema                           */
/* -------------------------------------------------------------------------- */

export interface ParameterDefinition {
  type:
    | "string"
    | "number"
    | "boolean"
    | "object"
    | "array";

  description?: string;
}

export interface EndpointDefinition<
  TRequest = unknown,
  TResponse = unknown,
> {
  /**
   * Tool name
   */
  name: string;

  /**
   * HTTP Method
   */
  method: HttpMethod;

  /**
   * API Path
   */
  path: string;

  /**
   * Description used by AI
   */
  description: string;

  /**
   * JSON Schema Properties
   */
  parameters?: Record<
    string,
    ParameterDefinition
  >;

  /**
   * Required fields
   */
  required?: string[];

  /**
   * Generic request type
   */
  request?: TRequest;

  /**
   * Generic response type
   */
  response?: TResponse;
}

/* -------------------------------------------------------------------------- */
/* Error                                   */
/* -------------------------------------------------------------------------- */

export interface DeloraError {
  code?: number;

  message: string;
}