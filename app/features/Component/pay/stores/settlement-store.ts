"use client";

import { create } from "zustand";

export type SettlementStatus =
  | "idle"
  | "pending"
  | "confirming"
  | "confirmed"
  | "completed"
  | "failed";

export interface Settlement {
  id: string;

  invoiceId: string;

  paymentId: string;

  txHash: string;

  network: string;

  token: string;

  amount: number;

  blockNumber?: number;

  confirmations: number;

  requiredConfirmations: number;

  settledAt?: string;

  status: SettlementStatus;
}

interface SettlementStore {
  settlement?: Settlement;

  loading: boolean;

  error?: string;

  setSettlement: (
    settlement: Settlement
  ) => void;

  updateSettlement: (
    settlement: Partial<Settlement>
  ) => void;

  setStatus: (
    status: SettlementStatus
  ) => void;

  setConfirmations: (
    confirmations: number
  ) => void;

  incrementConfirmation: () => void;

  setBlockNumber: (
    blockNumber: number
  ) => void;

  setSettledAt: (
    settledAt: string
  ) => void;

  setLoading: (
    loading: boolean
  ) => void;

  setError: (
    error?: string
  ) => void;

  clearSettlement: () => void;

  reset: () => void;
}

const initialState = {
  settlement: undefined,

  loading: false,

  error: undefined,
};

export const useSettlementStore =
  create<SettlementStore>((set) => ({
    ...initialState,

    setSettlement: (settlement) =>
      set({ settlement }),

    updateSettlement: (settlement) =>
      set((state) => ({
        settlement: state.settlement
          ? {
              ...state.settlement,
              ...settlement,
            }
          : undefined,
      })),

    setStatus: (status) =>
      set((state) => ({
        settlement: state.settlement
          ? {
              ...state.settlement,
              status,
            }
          : undefined,
      })),

    setConfirmations: (confirmations) =>
      set((state) => ({
        settlement: state.settlement
          ? {
              ...state.settlement,
              confirmations,
            }
          : undefined,
      })),

    incrementConfirmation: () =>
      set((state) => ({
        settlement: state.settlement
          ? {
              ...state.settlement,
              confirmations:
                state.settlement.confirmations + 1,
            }
          : undefined,
      })),

    setBlockNumber: (blockNumber) =>
      set((state) => ({
        settlement: state.settlement
          ? {
              ...state.settlement,
              blockNumber,
            }
          : undefined,
      })),

    setSettledAt: (settledAt) =>
      set((state) => ({
        settlement: state.settlement
          ? {
              ...state.settlement,
              settledAt,
            }
          : undefined,
      })),

    setLoading: (loading) =>
      set({ loading }),

    setError: (error) =>
      set({ error }),

    clearSettlement: () =>
      set({
        settlement: undefined,
      }),

    reset: () =>
      set(initialState),
  }));