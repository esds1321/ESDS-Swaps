"use client";

import { create } from "zustand";

export interface Merchant {
  id: string;

  name: string;

  category: string;

  location: string;

  logo?: string;

  description?: string;

  website?: string;

  email?: string;

  phone?: string;

  verified: boolean;

  online: boolean;
}

interface MerchantStore {
  merchant?: Merchant;

  loading: boolean;

  error?: string;

  setMerchant: (
    merchant: Merchant
  ) => void;

  updateMerchant: (
    merchant: Partial<Merchant>
  ) => void;

  setLoading: (
    loading: boolean
  ) => void;

  setError: (
    error?: string
  ) => void;

  clearMerchant: () => void;

  reset: () => void;
}

const initialState = {
  merchant: undefined,

  loading: false,

  error: undefined,
};

export const useMerchantStore =
  create<MerchantStore>((set) => ({
    ...initialState,

    setMerchant: (merchant) =>
      set({ merchant }),

    updateMerchant: (merchant) =>
      set((state) => ({
        merchant: state.merchant
          ? {
              ...state.merchant,
              ...merchant,
            }
          : undefined,
      })),

    setLoading: (loading) =>
      set({ loading }),

    setError: (error) =>
      set({ error }),

    clearMerchant: () =>
      set({
        merchant: undefined,
      }),

    reset: () =>
      set(initialState),
  }));