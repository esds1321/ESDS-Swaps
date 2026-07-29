"use client";

import { create } from "zustand";

export type PaymentStatus =
  | "idle"
  | "pending"
  | "confirming"
  | "success"
  | "failed"
  | "cancelled";

export interface PaymentState {
  invoiceId: string;

  merchantId: string;

  amount: number;

  currency: string;

  token: string;

  network: string;

  txHash?: string;

  status: PaymentStatus;

  loading: boolean;

  error?: string;
}

interface PaymentStore extends PaymentState {
  setInvoiceId: (
    invoiceId: string
  ) => void;

  setMerchantId: (
    merchantId: string
  ) => void;

  setAmount: (
    amount: number
  ) => void;

  setCurrency: (
    currency: string
  ) => void;

  setToken: (
    token: string
  ) => void;

  setNetwork: (
    network: string
  ) => void;

  setTxHash: (
    txHash: string
  ) => void;

  setStatus: (
    status: PaymentStatus
  ) => void;

  setLoading: (
    loading: boolean
  ) => void;

  setError: (
    error?: string
  ) => void;

  reset: () => void;
}

const initialState: PaymentState = {
  invoiceId: "",

  merchantId: "",

  amount: 0,

  currency: "IDR",

  token: "USDT",

  network: "Base",

  txHash: "",

  status: "idle",

  loading: false,

  error: undefined,
};

export const usePaymentStore =
  create<PaymentStore>((set) => ({
    ...initialState,

    setInvoiceId: (invoiceId) =>
      set({ invoiceId }),

    setMerchantId: (merchantId) =>
      set({ merchantId }),

    setAmount: (amount) =>
      set({ amount }),

    setCurrency: (currency) =>
      set({ currency }),

    setToken: (token) =>
      set({ token }),

    setNetwork: (network) =>
      set({ network }),

    setTxHash: (txHash) =>
      set({ txHash }),

    setStatus: (status) =>
      set({ status }),

    setLoading: (loading) =>
      set({ loading }),

    setError: (error) =>
      set({ error }),

    reset: () =>
      set(initialState),
  }));