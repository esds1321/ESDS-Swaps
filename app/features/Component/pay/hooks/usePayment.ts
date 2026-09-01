"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { paymentService } from "../services/payment.service";

import type {
  Payment,
  PaymentReceipt,
  CreatePaymentRequest,
} from "../types/payment";

export interface PaymentError {
  code: string;
  message: string;
}

// Status yang tidak boleh dibatalkan lagi.
const NON_CANCELLABLE_STATUSES = ["success", "failed", "cancelled"] as const;

// NOTE: ACTIVE_STATUSES dan POLL_INTERVAL_MS belum dipakai karena
// paymentService.create() saat ini tidak mengekspos status transisional
// (lihat catatan di dekat definisi `status` di bawah). Disiapkan untuk
// dipakai lagi begitu backend mendukung polling status pembayaran.
// const ACTIVE_STATUSES = ["pending", "confirming"] as const;
// const POLL_INTERVAL_MS = 3000;

// Menerima Payment yang txHash-nya sudah dipastikan ada (bukan undefined)
// di sisi pemanggil, lewat helper hasTxHash di bawah. Ini menjaga agar
// TypeScript narrowing tetap berlaku di dalam fungsi.
function buildReceipt(result: Payment & { txHash: string }): PaymentReceipt {
  return {
    paymentId: result.id,
    invoiceId: result.invoiceId,
    merchantId: result.merchantId,
    merchantName: result.merchantName,
    amount: result.amount,
    currency: result.currency,
    token: result.token,
    network: result.network,
    txHash: result.txHash,
    blockNumber: result.blockNumber,
    explorerUrl: result.explorerUrl,
    createdAt: result.createdAt,
    completedAt: result.completedAt,
    status: result.status,
  };
}

// Type guard: mempersempit `txHash` dari `string | undefined` menjadi `string`
// dengan cara yang bisa "dibawa" TypeScript ke dalam pemanggilan fungsi lain.
function hasTxHash(p: Payment): p is Payment & { txHash: string } {
  return typeof p.txHash === "string" && p.txHash.length > 0;
}

export function usePayment() {
  const [payment, setPayment] = useState<Payment>();
  const [receipt, setReceipt] = useState<PaymentReceipt>();
  const [request, setRequest] = useState<CreatePaymentRequest>();
  const [loading, setLoading] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState<PaymentError>();

  // Mencegah setState setelah unmount.
  const isMountedRef = useRef(true);

  // Mencegah dua `pay()` berjalan bersamaan (double-submit).
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const pay = useCallback(async (data: CreatePaymentRequest) => {
    // Guard: cegah pemanggilan bersamaan (misal double-tap tombol bayar).
    if (isSubmittingRef.current) {
      return undefined;
    }

    isSubmittingRef.current = true;

    try {
      setLoading(true);
      setError(undefined);
      setReceipt(undefined);
      setRequest(data);

      const result = await paymentService.create(data);

      if (!isMountedRef.current) return result;

      setPayment(result);

      if (hasTxHash(result)) {
        setReceipt(buildReceipt(result));
      }

      return result;
    } catch (e) {
      if (!isMountedRef.current) return undefined;

      setError({
        code: "PAYMENT_FAILED",
        message: e instanceof Error ? e.message : "Unknown error",
      });

      return undefined;
    } finally {
      isSubmittingRef.current = false;
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const cancel = useCallback(async () => {
    if (!payment) return;

    // Guard: jangan batalkan payment yang sudah final, dan cegah double-cancel.
    if (
      cancelling ||
      NON_CANCELLABLE_STATUSES.includes(
        payment.status as (typeof NON_CANCELLABLE_STATUSES)[number],
      )
    ) {
      return;
    }

    try {
      setCancelling(true);
      setError(undefined);

      const result = await paymentService.cancel(payment.id);

      if (!isMountedRef.current) return;

      setPayment((prev) => (prev ? { ...prev, status: result.status } : prev));
      setReceipt((prev) => (prev ? { ...prev, status: result.status } : prev));
    } catch (e) {
      if (!isMountedRef.current) return;

      setError({
        code: "CANCEL_FAILED",
        message: e instanceof Error ? e.message : "Failed to cancel payment.",
      });
    } finally {
      if (isMountedRef.current) {
        setCancelling(false);
      }
    }
  }, [payment, cancelling]);

  const reset = useCallback(() => {
    setPayment(undefined);
    setReceipt(undefined);
    setRequest(undefined);
    setError(undefined);
    setLoading(false);
    setCancelling(false);
  }, []);

  const status = payment?.status ?? "idle";

  // CATATAN: paymentService.create() saat ini bersifat self-contained —
  // seluruh alur (prepare -> sign -> broadcast -> confirm) berjalan di dalam
  // satu Promise dan baru resolve setelah status sudah final ("success").
  // Karena itu tidak ada state "pending"/"confirming" yang perlu dipantau
  // dari luar, jadi polling tidak diperlukan untuk implementasi saat ini.
  //
  // Kalau nanti service diubah agar create() bisa langsung mengembalikan
  // status "pending"/"confirming" (misal broadcast on-chain yang butuh
  // menunggu konfirmasi block secara async), tambahkan method
  // `getStatus(id): Promise<Payment>` di PaymentService, lalu aktifkan
  // kembali polling seperti pola berikut:
  //
  // useEffect(() => {
  //   if (!payment?.id) return;
  //   if (!ACTIVE_STATUSES.includes(status as (typeof ACTIVE_STATUSES)[number])) return;
  //   const interval = setInterval(async () => {
  //     const updated = await paymentService.getStatus(payment.id);
  //     if (!isMountedRef.current) return;
  //     setPayment(updated);
  //     if (hasTxHash(updated)) setReceipt(buildReceipt(updated));
  //   }, POLL_INTERVAL_MS);
  //   return () => clearInterval(interval);
  // }, [payment?.id, status]);

  const isPending = useMemo(
    () => loading || status === "pending" || status === "confirming",
    [loading, status],
  );

  return {
    payment,
    receipt,
    request,
    error,
    loading,
    cancelling,
    status,

    pay,
    cancel,
    reset,

    isIdle: status === "idle",
    isPending,
    isConfirming: status === "confirming",
    isSuccess: status === "success",
    isFailed: status === "failed",
    isCancelled: status === "cancelled",
  };
}