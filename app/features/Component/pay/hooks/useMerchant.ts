"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { merchantService } from "../services/merchant.service";

import type {
  Merchant,
  UpdateMerchantRequest,
} from "../types/merchant";

const INITIAL_MERCHANT: Merchant = {
  id: "",

  name: "",

  category: "Other",

  description: "",

  logo: "",

  banner: "",

  location: "",

  address: "",

  website: "",

  email: "",

  phone: "",

  walletAddress: "",

  avatar: "",

  verified: false,

  online: false,

  acceptingPayments: false,

  supportedNetworks: [],

  supportedTokens: [],

  createdAt: new Date().toISOString(),

  updatedAt: new Date().toISOString(),
};

export function useMerchant(
  merchantId = "MER-001",
) {
  const [merchant, setMerchant] =
    useState<Merchant>(
      INITIAL_MERCHANT,
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(
      null,
    );

  /**
   * Load Merchant
   */
  const loadMerchant =
    useCallback(async () => {
      try {
        setLoading(true);

        setError(null);

        const response =
          await merchantService.getMerchant(
            merchantId,
          );

        setMerchant(
          response.merchant,
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load merchant.",
        );
      } finally {
        setLoading(false);
      }
    }, [merchantId]);

  /**
   * Refresh
   */
  const refresh =
    useCallback(async () => {
      await loadMerchant();
    }, [loadMerchant]);

  /**
   * Update Merchant
   */
  const updateMerchant =
    useCallback(
      async (
        data: UpdateMerchantRequest,
      ) => {
        try {
          await merchantService.update(
            merchant.id,
            data,
          );

          setMerchant((prev) => ({
            ...prev,
            ...data,
            updatedAt:
              new Date().toISOString(),
          }));
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to update merchant.",
          );
        }
      },
      [merchant.id],
    );

  /**
   * Online Status
   */
  const setOnline =
    useCallback(
      async (
        online: boolean,
      ) => {
        await updateMerchant({
          online,
        });
      },
      [updateMerchant],
    );

  /**
   * Verification
   */
  const setVerified =
    useCallback(
      async (
        verified: boolean,
      ) => {
        await updateMerchant({
          verified,
        });
      },
      [updateMerchant],
    );

  /**
   * Enable Payment
   */
  const enablePayments =
    useCallback(async () => {
      await updateMerchant({
        acceptingPayments: true,
      });
    }, [updateMerchant]);

  /**
   * Disable Payment
   */
  const disablePayments =
    useCallback(async () => {
      await updateMerchant({
        acceptingPayments: false,
      });
    }, [updateMerchant]);

  /**
   * Reset
   */
  const resetMerchant =
    useCallback(() => {
      setMerchant(
        INITIAL_MERCHANT,
      );
    }, []);

  useEffect(() => {
    loadMerchant();
  }, [loadMerchant]);

  const networkCount =
    merchant.supportedNetworks
      .length;

  const tokenCount =
    merchant.supportedTokens
      .length;

  const isReady = useMemo(
    () =>
      merchant.acceptingPayments &&
      merchant.online &&
      merchant.verified,
    [merchant],
  );

  return {
    merchant,

    loading,

    error,

    refresh,

    loadMerchant,

    updateMerchant,

    setOnline,

    setVerified,

    enablePayments,

    disablePayments,

    resetMerchant,

    networkCount,

    tokenCount,

    isReady,

    isVerified:
      merchant.verified,

    isOnline:
      merchant.online,

    acceptsPayments:
      merchant.acceptingPayments,
  };
}