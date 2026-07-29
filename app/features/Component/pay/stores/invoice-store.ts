"use client";

import { create } from "zustand";

export type InvoiceStatus =
  | "draft"
  | "pending"
  | "paid"
  | "expired"
  | "cancelled";

export interface Invoice {
  id: string;

  merchantId: string;

  description: string;

  amount: number;

  currency: string;

  token: string;

  network: string;

  expiresAt?: string;

  createdAt?: string;

  paidAt?: string;

  txHash?: string;

  status: InvoiceStatus;
}

interface InvoiceStore {
  invoice?: Invoice;

  loading: boolean;

  error?: string;

  setInvoice: (
    invoice: Invoice
  ) => void;

  updateInvoice: (
    invoice: Partial<Invoice>
  ) => void;

  setStatus: (
    status: InvoiceStatus
  ) => void;

  setTxHash: (
    txHash: string
  ) => void;

  setLoading: (
    loading: boolean
  ) => void;

  setError: (
    error?: string
  ) => void;

  clearInvoice: () => void;

  reset: () => void;
}

const initialState = {
  invoice: undefined,

  loading: false,

  error: undefined,
};

export const useInvoiceStore =
  create<InvoiceStore>((set) => ({
    ...initialState,

    setInvoice: (invoice) =>
      set({ invoice }),

    updateInvoice: (invoice) =>
      set((state) => ({
        invoice: state.invoice
          ? {
              ...state.invoice,
              ...invoice,
            }
          : undefined,
      })),

    setStatus: (status) =>
      set((state) => ({
        invoice: state.invoice
          ? {
              ...state.invoice,
              status,
            }
          : undefined,
      })),

    setTxHash: (txHash) =>
      set((state) => ({
        invoice: state.invoice
          ? {
              ...state.invoice,
              txHash,
            }
          : undefined,
      })),

    setLoading: (loading) =>
      set({ loading }),

    setError: (error) =>
      set({ error }),

    clearInvoice: () =>
      set({
        invoice: undefined,
      }),

    reset: () =>
      set(initialState),
  }));