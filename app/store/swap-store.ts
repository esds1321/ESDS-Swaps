import { create } from "zustand";

export interface FeeItem {
  name: string;
  amount: string;
  symbol: string;
}

export interface QuoteData {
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

  calldata: {
    to: `0x${string}`;
    data: `0x${string}`;
    value: string;
  } | null;

  warnings: {
    code: string;
    message: string;
  }[];

  feeBreakdown: FeeItem[];
}

export type SwapStatus =
  | "idle"
  | "preparing"
  | "approving"
  | "signing"
  | "pending"
  | "success"
  | "failed"
  | "error";

interface SwapStore {
  // ========================
  // Quote
  // ========================

  loading: boolean;

  valid: boolean;

  slippage: number;

  quoteUpdatedAt: number;

  quoteExpiresAt: number;

  quote: QuoteData;

  // ========================
  // Transaction
  // ========================

  status: SwapStatus;

  swapHash: `0x${string}` | null;

  explorerUrl: string;

  error: string | null;

  // ========================
  // Quote Actions
  // ========================

  setLoading: (
    loading: boolean
  ) => void;

  setValid: (
    valid: boolean
  ) => void;

  setSlippage: (
    value: number
  ) => void;

  setQuote: (
    quote: Partial<QuoteData>
  ) => void;

  setQuoteUpdatedAt: (
    timestamp: number
  ) => void;

  setQuoteExpiresAt: (
    timestamp: number
  ) => void;

  isQuoteExpired: () => boolean;

  // ========================
  // Transaction Actions
  // ========================

  setStatus: (
    status: SwapStatus
  ) => void;

  setSwapHash: (
    hash: `0x${string}` | null
  ) => void;

  setExplorerUrl: (
    url: string
  ) => void;

  setError: (
    error: string | null
  ) => void;

  resetQuote: () => void;
}

const emptyQuote: QuoteData = {
  amountOut: "",

  minimumReceived: "-",

  route: "-",

  bridge: "-",

  dex: "-",

  estimatedTime: "-",

  networkFee: {
    amount: "0",
    symbol: "",
  },

  priceImpact: "-",

  calldata: null,

  warnings: [],

  feeBreakdown: [],
};

export const useSwapStore =
  create<SwapStore>((set, get) => ({
    // ========================
    // Quote
    // ========================

    loading: false,

    valid: false,

    slippage: 0.5,

    quoteUpdatedAt: 0,

    quoteExpiresAt: 0,

    quote: emptyQuote,

    // ========================
    // Transaction
    // ========================

    status: "idle",

    swapHash: null,

    explorerUrl: "",

    error: null,

    // ========================
    // Quote Actions
    // ========================

    setLoading: (loading) =>
      set({ loading }),

    setValid: (valid) =>
      set({ valid }),

    setSlippage: (slippage) =>
      set({ slippage }),

    setQuote: (quote) =>
      set((state) => ({
        quote: {
          ...state.quote,
          ...quote,
        },
      })),

    setQuoteUpdatedAt: (
      quoteUpdatedAt
    ) =>
      set({
        quoteUpdatedAt,
      }),

    setQuoteExpiresAt: (
      quoteExpiresAt
    ) =>
      set({
        quoteExpiresAt,
      }),

    isQuoteExpired: () =>
      Date.now() >
      get().quoteExpiresAt,

    // ========================
    // Transaction Actions
    // ========================

    setStatus: (status) =>
      set({
        status,
      }),

    setSwapHash: (
      swapHash
    ) =>
      set({
        swapHash,
      }),

    setExplorerUrl: (
      explorerUrl
    ) =>
      set({
        explorerUrl,
      }),

    setError: (error) =>
      set({
        error,
      }),

    resetQuote: () =>
      set({
        quote: emptyQuote,

        quoteUpdatedAt: 0,

        quoteExpiresAt: 0,

        valid: false,

        status: "idle",

        swapHash: null,

        explorerUrl: "",

        error: null,
      }),
  }));