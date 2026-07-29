"use client";

import { create } from "zustand";

export type HistoryType =
  | "pay"
  | "receive";

export type HistoryStatus =
  | "pending"
  | "confirming"
  | "success"
  | "failed"
  | "cancelled";

export interface PaymentHistory {
  id: string;

  invoiceId: string;

  merchantId: string;

  merchantName: string;

  amount: number;

  currency: string;

  token: string;

  network: string;

  txHash?: string;

  date: string;

  type: HistoryType;

  status: HistoryStatus;
}

interface HistoryStore {
  history: PaymentHistory[];

  loading: boolean;

  error?: string;

  setHistory: (
    history: PaymentHistory[]
  ) => void;

  addHistory: (
    history: PaymentHistory
  ) => void;

  updateHistory: (
    id: string,
    history: Partial<PaymentHistory>
  ) => void;

  removeHistory: (
    id: string
  ) => void;

  clearHistory: () => void;

  getById: (
    id: string
  ) => PaymentHistory | undefined;

  getByInvoice: (
    invoiceId: string
  ) => PaymentHistory | undefined;

  setLoading: (
    loading: boolean
  ) => void;

  setError: (
    error?: string
  ) => void;

  reset: () => void;
}

const initialState = {
  history: [] as PaymentHistory[],

  loading: false,

  error: undefined,
};

export const useHistoryStore =
  create<HistoryStore>((set, get) => ({
    ...initialState,

    setHistory: (history) =>
      set({ history }),

    addHistory: (history) =>
      set((state) => ({
        history: [
          history,
          ...state.history,
        ],
      })),

    updateHistory: (
      id,
      history
    ) =>
      set((state) => ({
        history: state.history.map(
          (item) =>
            item.id === id
              ? {
                  ...item,
                  ...history,
                }
              : item
        ),
      })),

    removeHistory: (id) =>
      set((state) => ({
        history: state.history.filter(
          (item) => item.id !== id
        ),
      })),

    clearHistory: () =>
      set({
        history: [],
      }),

    getById: (id) =>
      get().history.find(
        (item) => item.id === id
      ),

    getByInvoice: (
      invoiceId
    ) =>
      get().history.find(
        (item) =>
          item.invoiceId ===
          invoiceId
      ),

    setLoading: (loading) =>
      set({ loading }),

    setError: (error) =>
      set({ error }),

    reset: () =>
      set(initialState),
  }));