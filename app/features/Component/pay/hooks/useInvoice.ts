"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { invoiceService } from "../services/invoice.service";

import type {
  Invoice,
  InvoiceStatus,
  UpdateInvoiceRequest,
} from "../types/invoice";

const INITIAL_INVOICE: Invoice = {
  id: "",

  merchantId: "",

  merchantName: "",

  description: "",

  amount: 0,

  currency: "IDR",

  token: "USDT",

  network: "",

  qrValue: "",

  txHash: "",

  createdAt: new Date().toISOString(),

  expiresAt: new Date().toISOString(),

  status: "draft",
};

export function useInvoice(
  invoiceId = "INV-20260728-0001",
) {
  const [invoice, setInvoice] =
    useState<Invoice>(
      INITIAL_INVOICE,
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(
      null,
    );

  /**
   * Load Invoice
   */
  const loadInvoice =
    useCallback(async () => {
      try {
        setLoading(true);

        setError(null);

        const response =
          await invoiceService.getInvoice(
            invoiceId,
          );

        setInvoice(
          response.invoice,
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load invoice.",
        );
      } finally {
        setLoading(false);
      }
    }, [invoiceId]);

  /**
   * Refresh
   */
  const refresh =
    useCallback(async () => {
      await loadInvoice();
    }, [loadInvoice]);

  /**
   * Update Invoice
   */
  const updateInvoice =
    useCallback(
      async (
        data: UpdateInvoiceRequest,
      ) => {
        try {
          const response =
            await invoiceService.update(
              invoice.id,
              data,
            );

          setInvoice(
            response.invoice,
          );
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to update invoice.",
          );
        }
      },
      [invoice.id],
    );

  /**
   * Update Status
   */
  const setStatus =
    useCallback(
      async (
        status: InvoiceStatus,
      ) => {
        await updateInvoice({
          status,
        });
      },
      [updateInvoice],
    );

  /**
   * Reset
   */
  const resetInvoice =
    useCallback(() => {
      setInvoice(
        INITIAL_INVOICE,
      );
    }, []);

  useEffect(() => {
    loadInvoice();
  }, [loadInvoice]);

  /**
   * Computed
   */
  const expired =
    useMemo(() => {
      return (
        new Date() >
          new Date(
            invoice.expiresAt,
          ) ||
        invoice.status ===
          "expired"
      );
    }, [invoice]);

  const remainingSeconds =
    useMemo(() => {
      const diff =
        new Date(
          invoice.expiresAt,
        ).getTime() -
        Date.now();

      return Math.max(
        0,
        Math.floor(diff / 1000),
      );
    }, [invoice]);

  return {
    invoice,

    loading,

    error,

    refresh,

    loadInvoice,

    updateInvoice,

    setStatus,

    resetInvoice,

    expired,

    remainingSeconds,

    isDraft:
      invoice.status ===
      "draft",

    isPending:
      invoice.status ===
      "pending",

    isPaid:
      invoice.status ===
      "paid",

    isExpired:
      invoice.status ===
      "expired",

    isCancelled:
      invoice.status ===
      "cancelled",
  };
}