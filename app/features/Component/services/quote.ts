import { deloraGet } from "./delora";

// ============================================================================
// CONFIGURATION
// ============================================================================

export const DEFAULT_INTEGRATOR = "ESDS-Swap";

// ============================================================================
// TYPES
// ============================================================================

export interface QuoteParams {
  originChainId: number;
  destinationChainId: number;

  originCurrency: string;
  destinationCurrency: string;

  senderAddress: string;
  receiverAddress?: string;

  amount: string;

  slippage?: number;

  integrator?: string;
}

interface DeloraQuoteResponse {
  inputAmount?: string;
  outputAmount?: string;
  minOutputAmount?: string;

  adapter?: string;

  inputUsd?: string;
  outputUsd?: string;

  calldata?: {
    to: `0x${string}`;
    value?: string;
    data: string;
  };

  fees?: {
    total?: {
      amount: string;
      currencySymbol: string;
      currencyAddress?: string;
      chainId?: number;
      decimals?: number;
    };

    totalUsd?: string;
    breakdown?: DeloraFeeBreakdown[];
  };

  gas?: {
    gasPrice?: string;
    maxFeePerGas?: string;
    maxPriorityFeePerGas?: string;
  };

  priceImpact?: string;

  warnings?: {
    code: string;
    message: string;
  }[];
}

export interface FeeBreakdownItem {
  name: string;
  amount: string;
  symbol: string;
}

interface DeloraFeeBreakdown {
  name?: string;
  type?: string;
  label?: string;
  amount?: string;
  currencySymbol?: string;
  symbol?: string;
}

export interface QuoteResponse {
  amountOut: string;
  minimumReceived: string;

  route: string;
  bridge: string;
  dex: string;

  estimatedTime: string;

  networkFee: {
    amount: string;
    symbol: string;
  };

  priceImpact: string;

  feeBreakdown: FeeBreakdownItem[];

  calldata: {
    to: `0x${string}`;
    data: `0x${string}`;
    value: string;
  } | null;

  gas?: DeloraQuoteResponse["gas"];

  warnings?: DeloraQuoteResponse["warnings"];
}

// ============================================================================
// HELPERS
// ============================================================================

function normalizeHex(value: string): `0x${string}` {
  return (
    value.startsWith("0x")
      ? value
      : `0x${value}`
  ) as `0x${string}`;
}

function formatAdapterName(value?: string): string {
  if (!value) return "-";

  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function isBridgeAdapter(value: string): boolean {
  const name = value.toLowerCase();

  return (
    name.includes("bridge") ||
    name.includes("intent") ||
    name.includes("relay") ||
    name.includes("across") ||
    name.includes("stargate") ||
    name.includes("wormhole") ||
    name.includes("ccip")
  );
}

function mapBreakdown(
  items?: DeloraFeeBreakdown[]
): FeeBreakdownItem[] {
  if (!items) return [];

  return items.map((item) => ({
    name: item.name ?? item.label ?? item.type ?? "Fee",
    amount: item.amount ?? "0",
    symbol: item.currencySymbol ?? item.symbol ?? "",
  }));
}

// ============================================================================
// GET QUOTE
// ============================================================================

export async function getQuote(
  params: QuoteParams
): Promise<QuoteResponse> {
  const query = new URLSearchParams();

  query.set(
    "originChainId",
    String(params.originChainId)
  );

  query.set(
    "destinationChainId",
    String(params.destinationChainId)
  );

  query.set(
    "originCurrency",
    params.originCurrency
  );

  query.set(
    "destinationCurrency",
    params.destinationCurrency
  );

  query.set(
    "senderAddress",
    params.senderAddress
  );

  query.set(
    "amount",
    params.amount
  );

  if (params.receiverAddress) {
    query.set(
      "receiverAddress",
      params.receiverAddress
    );
  }

  if (params.slippage !== undefined) {
    query.set(
      "slippage",
      String(params.slippage)
    );
  }

  // Integrator identification only.
  // No ESDS Swap commission or fee recipient is configured.

  const integrator =
    params.integrator ?? DEFAULT_INTEGRATOR;

  query.set("integrator", integrator);

  // IMPORTANT:
  // Do not send:
  // fee
  // feeRecipient
  // feeReceiver
  // referrerAddress

  // ========================================================================
  // REQUEST
  // ========================================================================

  const endpoint = `/quotes?${query.toString()}`;

  console.log("[ESDS] Quote request:", endpoint);

  const response =
    await deloraGet<DeloraQuoteResponse>(endpoint);

  if (!response) {
    throw new Error(
      "Delora returned an empty quote response."
    );
  }

  // ========================================================================
  // DEBUG
  // ========================================================================

  console.log("===== RAW DELORA RESPONSE =====");
  console.log(response);
  console.log("adapter:", response.adapter);
  console.log("priceImpact:", response.priceImpact);
  console.log("fees:", response.fees);
  console.log("fees.total:", response.fees?.total);
  console.log(
    JSON.stringify(response.fees?.total, null, 2)
  );
  console.log("fees.breakdown:", response.fees?.breakdown);
  console.log("==============================");

  console.log("===== DELORA CALLDATA =====");
  console.log(response.calldata);
  console.log("to:", response.calldata?.to);
  console.log("value:", response.calldata?.value);
  console.log(
    "selector:",
    response.calldata?.data?.slice(0, 10)
  );
  console.log("===========================");

  console.log("===== DELORA REQUEST =====");
  console.log(query.toString());
  console.log("==========================");

  // ========================================================================
  // VALIDATE RESPONSE
  // ========================================================================

  if (!response.outputAmount) {
    throw new Error(
      "Invalid quote response: outputAmount is missing."
    );
  }

  // ========================================================================
  // ROUTE
  // ========================================================================

  const adapter = formatAdapterName(response.adapter);

  const bridge = isBridgeAdapter(adapter)
    ? adapter
    : "-";

  const dex = isBridgeAdapter(adapter)
    ? "-"
    : adapter;

  // ========================================================================
  // RETURN
  // ========================================================================

  return {
    amountOut: response.outputAmount,

    minimumReceived:
      response.minOutputAmount ??
      response.outputAmount,

    route: adapter,

    bridge,

    dex,

    estimatedTime: "~30 sec",

    networkFee: {
      amount:
        response.fees?.total?.amount ?? "0",

      symbol:
        response.fees?.total?.currencySymbol ?? "",
    },

    priceImpact: response.priceImpact
      ? `${Number(response.priceImpact).toFixed(2)}%`
      : "-",

    calldata: response.calldata
      ? {
          to: response.calldata.to,

          data: normalizeHex(
            response.calldata.data
          ),

          value:
            response.calldata.value ?? "0",
        }
      : null,

    gas: response.gas,

    warnings: response.warnings ?? [],

    feeBreakdown: mapBreakdown(
      response.fees?.breakdown
    ),
  };
}