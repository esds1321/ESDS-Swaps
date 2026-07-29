"use client";

import { useCallback, useMemo, useState } from "react";

export interface QRScanResult {
  raw: string;

  merchant?: string;

  invoice?: string;

  amount?: number;

  currency?: string;

  token?: string;

  network?: string;

  receiver?: string;
}

export function useQRScanner() {
  const [result, setResult] =
    useState<QRScanResult | null>(null);

  const [scanning, setScanning] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const parseQR = useCallback(
    (raw: string): QRScanResult => {
      try {
        const output: QRScanResult = {
          raw,
        };

        if (raw.startsWith("esds://")) {
          const url = new URL(raw);

          output.merchant =
            url.searchParams.get("merchant") ??
            undefined;

          output.invoice =
            url.searchParams.get("invoice") ??
            undefined;

          output.currency =
            url.searchParams.get("currency") ??
            undefined;

          output.token =
            url.searchParams.get("token") ??
            undefined;

          output.network =
            url.searchParams.get("network") ??
            undefined;

          output.receiver =
            url.searchParams.get("receiver") ??
            undefined;

          const amount =
            url.searchParams.get("amount");

          if (amount) {
            output.amount =
              Number(amount);
          }
        }

        return output;
      } catch {
        return {
          raw,
        };
      }
    },
    []
  );

  const onScan = useCallback(
    (value: string) => {
      setError(null);

      const parsed = parseQR(value);

      setResult(parsed);

      setScanning(false);
    },
    [parseQR]
  );

  const start = useCallback(() => {
    setScanning(true);

    setError(null);
  }, []);

  const stop = useCallback(() => {
    setScanning(false);
  }, []);

  const reset = useCallback(() => {
    setScanning(false);

    setResult(null);

    setError(null);
  }, []);

  const onError = useCallback(
    (err: Error | string) => {
      setScanning(false);

      setError(
        typeof err === "string"
          ? err
          : err.message
      );
    },
    []
  );

  const hasResult = useMemo(
    () => result !== null,
    [result]
  );

  return {
    result,

    scanning,

    error,

    hasResult,

    start,

    stop,

    reset,

    onScan,

    onError,

    parseQR,
  };
}