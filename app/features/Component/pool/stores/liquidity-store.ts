import { create } from "zustand";
import type { Hash } from "viem";

/* ============================================================
   STATUS
============================================================ */

export type LiquidityStatus =
  | "idle"
  | "building"
  | "signing"
  | "approving"
  | "approved"
  | "supplying"
  | "removing"
  | "pending"
  | "confirming"
  | "success"
  | "failed";

/* ============================================================
   STORE
============================================================ */

interface LiquidityStore {
  /* ========================================================
      INPUT
  ======================================================== */

  amount0: string;
  amount1: string;
  lpAmount: string;


  

  /* ========================================================
      PREVIEW
  ======================================================== */

  price: string;

  expectedLP: string;
  minimumLP: string;

  poolShare: string;
  priceImpact: string;
  networkFee: string;

  receiveToken0: string;
  receiveToken1: string;

  minimumToken0: string;
  minimumToken1: string;

  /* ========================================================
      APPROVAL
  ======================================================== */

  approved: boolean;
  approvalHash: Hash | null;

  /* ========================================================
      TRANSACTION
  ======================================================== */

  txHash: Hash | null;

  explorerUrl: string | null;

  confirmed: boolean;

  receiptOpen: boolean;

  statusMessage: string;

  /* ========================================================
      SETTINGS
  ======================================================== */

  slippage: number;

  /* ========================================================
      UI
  ======================================================== */

  loading: boolean;

  status: LiquidityStatus;

  error: string | null;

  /* ========================================================
      ACTIONS
  ======================================================== */

  setAmount0(value: string): void;
  setAmount1(value: string): void;

  setLPAmount(value: string): void;

  setPrice(value: string): void;

  setExpectedLP(value: string): void;
  setMinimumLP(value: string): void;

  setPoolShare(value: string): void;
  setPriceImpact(value: string): void;
  setNetworkFee(value: string): void;

  setReceiveToken0(value: string): void;
  setReceiveToken1(value: string): void;

  setMinimumToken0(value: string): void;
  setMinimumToken1(value: string): void;

  setApproved(value: boolean): void;
  setApprovalHash(value: Hash | null): void;

  setTxHash(value: Hash | null): void;
  setExplorerUrl(value: string | null): void;

  setConfirmed(value: boolean): void;
  setReceiptOpen(value: boolean): void;
  setStatusMessage(value: string): void;

  setSlippage(value: number): void;

  setLoading(value: boolean): void;
  setStatus(value: LiquidityStatus): void;
  setError(value: string | null): void;

  reset(): void;
}

/* ============================================================
   INITIAL STATE
============================================================ */

const initialState: Omit<LiquidityStore, keyof {
  setAmount0: never;
  setAmount1: never;
  setLPAmount: never;
  setPrice: never;
  setExpectedLP: never;
  setMinimumLP: never;
  setPoolShare: never;
  setPriceImpact: never;
  setNetworkFee: never;
  setReceiveToken0: never;
  setReceiveToken1: never;
  setMinimumToken0: never;
  setMinimumToken1: never;
  setApproved: never;
  setApprovalHash: never;
  setTxHash: never;
  setExplorerUrl: never;
  setConfirmed: never;
  setReceiptOpen: never;
  setStatusMessage: never;
  setSlippage: never;
  setLoading: never;
  setStatus: never;
  setError: never;
  reset: never;
}> = {
  amount0: "",
  amount1: "",

  lpAmount: "",

  price: "-",

  expectedLP: "0",
  minimumLP: "0",

  poolShare: "0%",
  priceImpact: "-",
  networkFee: "-",

  receiveToken0: "0",
  receiveToken1: "0",

  minimumToken0: "0",
  minimumToken1: "0",

  approved: false,
  approvalHash: null,

  txHash: null,

  explorerUrl: null,

  confirmed: false,

  receiptOpen: false,

  statusMessage: "",

  slippage: 0.5,

  loading: false,

  status: "idle",

  error: null,
};

/* ============================================================
   STORE
============================================================ */

export const useLiquidityStore =
  create<LiquidityStore>((set) => ({
    ...initialState,

    /* INPUT */

    setAmount0: (value) =>
      set({ amount0: value }),

    setAmount1: (value) =>
      set({ amount1: value }),

    setLPAmount: (value) =>
      set({ lpAmount: value }),

    /* PREVIEW */

    setPrice: (value) =>
      set({ price: value }),

    setExpectedLP: (value) =>
      set({ expectedLP: value }),

    setMinimumLP: (value) =>
      set({ minimumLP: value }),

    setPoolShare: (value) =>
      set({ poolShare: value }),

    setPriceImpact: (value) =>
      set({ priceImpact: value }),

    setNetworkFee: (value) =>
      set({ networkFee: value }),

    setReceiveToken0: (value) =>
      set({ receiveToken0: value }),

    setReceiveToken1: (value) =>
      set({ receiveToken1: value }),

    setMinimumToken0: (value) =>
      set({ minimumToken0: value }),

    setMinimumToken1: (value) =>
      set({ minimumToken1: value }),

    /* APPROVAL */

    setApproved: (value) =>
      set({ approved: value }),

    setApprovalHash: (value) =>
      set({ approvalHash: value }),

    /* TRANSACTION */

    setTxHash: (value) =>
      set({ txHash: value }),

    setExplorerUrl: (value) =>
      set({ explorerUrl: value }),

    setConfirmed: (value) =>
      set({ confirmed: value }),

    setReceiptOpen: (value) =>
      set({ receiptOpen: value }),

    setStatusMessage: (value) =>
      set({ statusMessage: value }),

    /* SETTINGS */

    setSlippage: (value) =>
      set({ slippage: value }),

    /* UI */

    setLoading: (value) =>
      set({ loading: value }),

    setStatus: (value) =>
      set({ status: value }),

    setError: (value) =>
      set({ error: value }),

    /* RESET */

    reset: () =>
      set(() => ({
        ...initialState,
      })),
  }));