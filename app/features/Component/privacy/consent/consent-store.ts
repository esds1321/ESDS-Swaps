"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export const CONSENT_VERSION = "1.0.0";

interface ConsentState {
  /**
   * Apakah user sudah menerima Privacy Policy
   */
  accepted: boolean;

  /**
   * Versi Privacy Policy yang diterima user
   */
  version: string | null;

  /**
   * Waktu persetujuan
   */
  acceptedAt: number | null;

  /**
   * User menerima privacy policy
   */
  accept: () => void;

  /**
   * User menolak privacy policy
   */
  reject: () => void;

  /**
   * Reset consent
   */
  reset: () => void;
}

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      accepted: false,

      version: null,

      acceptedAt: null,

      accept: () =>
        set({
          accepted: true,
          version: CONSENT_VERSION,
          acceptedAt: Date.now(),
        }),

      reject: () =>
        set({
          accepted: false,
          version: null,
          acceptedAt: null,
        }),

      reset: () =>
        set({
          accepted: false,
          version: null,
          acceptedAt: null,
        }),
    }),
    {
      name: "esds-privacy-consent",
    },
  ),
);