import {
  get,
  post,
} from "./client";

import {
  DeloraRegistry,
} from "./registry";

import type {
  RegistryKey,
} from "./registry";

import type {
  GetTokenOptions,
  QuoteRequest,
  AdvancedRoutesRequest,
  PopulateStepTransactionRequest,
} from "./types";

/* -------------------------------------------------------------------------- */
/* Execute Tool                                 */
/* -------------------------------------------------------------------------- */

export async function executeDeloraTool<
  T = unknown,
>(
  tool: RegistryKey,
  params?: unknown
): Promise<T> {
  const endpoint = DeloraRegistry[tool] as {
    method: "GET" | "POST";
    path: string;
  } | undefined;

  if (!endpoint) {
    throw new Error(
      `Unknown Delora tool: ${tool}`
    );
  }

  switch (endpoint.method) {
    case "GET":
      return get<T>(
        endpoint.path,
        params as any
      );

    case "POST":
      return post<T>(
        endpoint.path,
        params as any
      );

    default:
      throw new Error(
        `Unsupported HTTP Method: ${endpoint.method}`
      );
  }
}

/* -------------------------------------------------------------------------- */
/* Read Endpoints                                */
/* -------------------------------------------------------------------------- */

// 🌟 TAMBAHAN FUNGSI BARU: Untuk menarik data saldo wallet
export function getBalances(address: string) {
  return executeDeloraTool(
    "getBalances",
    { address }
  );
}

export function getChains() {
  return executeDeloraTool(
    "getChains"
  );
}

export function getTools() {
  return executeDeloraTool(
    "getTools"
  );
}

export function getPrices() {
  return executeDeloraTool(
    "getPrices"
  );
}

export function getTokens(
  chainId?: number
) {
  return executeDeloraTool(
    "getTokens",
    chainId
      ? { chainId }
      : undefined
  );
}

export function getToken(
  params: GetTokenOptions
) {
  return executeDeloraTool(
    "getToken",
    params
  );
}

export function getQuote(
  params: QuoteRequest
) {
  return executeDeloraTool(
    "getQuote",
    params
  );
}

/* -------------------------------------------------------------------------- */
/* Advanced Routes                               */
/* -------------------------------------------------------------------------- */

export function getAdvancedRoutes(
  body: AdvancedRoutesRequest
) {
  return executeDeloraTool(
    "getAdvancedRoutes",
    body
  );
}

export function populateStepTransaction(
  body: PopulateStepTransactionRequest
) {
  return executeDeloraTool(
    "populateStepTransaction",
    body
  );
}

/* -------------------------------------------------------------------------- */
/* Default Export                               */
/* -------------------------------------------------------------------------- */

const DeloraExecutor = {
  executeDeloraTool,

  getBalances, // 🌟 Pastikan diekspor ke modul luar

  getChains,

  getTools,

  getPrices,

  getTokens,

  getToken,

  getQuote,

  getAdvancedRoutes,

  populateStepTransaction,
};

export default DeloraExecutor;