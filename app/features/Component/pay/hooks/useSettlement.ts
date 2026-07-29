"use client";

import { useCallback, useMemo, useState } from "react";

export type SettlementStatus =
  | "idle"
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export interface Settlement {
  id: string;

  invoiceId: string;

  merchantId: string;

  txHash: string;

  network: string;

  token: string;

  amount: number;

  fee: number;

  settledAmount: number;

  settledAt?: Date;
}

export function useSettlement() {
  const [status, setStatus] =
    useState<SettlementStatus>("idle");

  const [settlement, setSettlement] =
    useState<Settlement | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const loading = useMemo(
    () =>
      status === "pending" ||
      status === "processing",
    [status]
  );

  const startSettlement =
    useCallback(
      async (
        data: Omit<
          Settlement,
          "settledAt"
        >
      ) => {
        try {
          setError(null);

          setStatus("pending");

          await new Promise((r) =>
            setTimeout(r, 800)
          );

          setStatus("processing");

          await new Promise((r) =>
            setTimeout(r, 1500)
          );

          setSettlement({
            ...data,
            settledAt: new Date(),
          });

          setStatus("completed");

          return true;
        } catch (e) {
          setStatus("failed");

          setError(
            e instanceof Error
              ? e.message
              : "Settlement failed"
          );

          return false;
        }
      },
      []
    );

  const reset = useCallback(() => {
    setStatus("idle");

    setSettlement(null);

    setError(null);
  }, []);

  return {
    settlement,

    status,

    loading,

    error,

    startSettlement,

    reset,

    isIdle:
      status === "idle",

    isPending:
      status === "pending",

    isProcessing:
      status === "processing",

    isCompleted:
      status === "completed",

    isFailed:
      status === "failed",
  };
}