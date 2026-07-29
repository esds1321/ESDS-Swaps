"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  paymentService,
} from "../services/payment.service";

import type {
  Payment,
  PaymentReceipt,
  CreatePaymentRequest,
} from "../types/payment";

export interface PaymentError {
  code: string;

  message: string;
}

export function usePayment() {
  const [payment, setPayment] =
    useState<Payment>();

  const [receipt, setReceipt] =
    useState<PaymentReceipt>();

  const [request, setRequest] =
    useState<CreatePaymentRequest>();

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<PaymentError>();

  const pay = useCallback(
    async (
      data: CreatePaymentRequest,
    ) => {
      try {
        setLoading(true);

        setError(undefined);

        setReceipt(undefined);

        setRequest(data);

        const result =
          await paymentService.create(
            data,
          );

        setPayment(result);

        if (result.txHash) {
          setReceipt({
            paymentId:
              result.id,

            invoiceId:
              result.invoiceId,

            merchantId:
              result.merchantId,

            merchantName:
              result.merchantName,

            amount:
              result.amount,

            currency:
              result.currency,

            token:
              result.token,

            network:
              result.network,

            txHash:
              result.txHash,

            blockNumber:
              result.blockNumber,

            explorerUrl:
              result.explorerUrl,

            createdAt:
              result.createdAt,

            completedAt:
              result.completedAt,

            status:
              result.status,
          });
        }

        return result;
      } catch (e) {
        setError({
          code:
            "PAYMENT_FAILED",

          message:
            e instanceof Error
              ? e.message
              : "Unknown error",
        });

        return undefined;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const cancel =
    useCallback(async () => {
      if (!payment) {
        return;
      }

      const result =
        await paymentService.cancel(
          payment.id,
        );

      setPayment((prev) =>
        prev
          ? {
              ...prev,
              status:
                result.status,
            }
          : prev,
      );

      setReceipt((prev) =>
        prev
          ? {
              ...prev,
              status:
                result.status,
            }
          : prev,
      );
    }, [payment]);

  const reset =
    useCallback(() => {
      setPayment(undefined);

      setReceipt(undefined);

      setRequest(undefined);

      setError(undefined);

      setLoading(false);
    }, []);

  const status =
    payment?.status ??
    "idle";

  const isPending =
    useMemo(
      () =>
        loading ||
        status ===
          "pending" ||
        status ===
          "confirming",
      [loading, status],
    );

  return {
    payment,

    receipt,

    request,

    error,

    loading,

    status,

    pay,

    cancel,

    reset,

    isIdle:
      status ===
      "idle",

    isPending,

    isConfirming:
      status ===
      "confirming",

    isSuccess:
      status ===
      "success",

    isFailed:
      status ===
      "failed",

    isCancelled:
      status ===
      "cancelled",
  };
}