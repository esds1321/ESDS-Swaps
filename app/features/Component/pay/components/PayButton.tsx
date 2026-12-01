"use client";

import { Orbitron } from "next/font/google";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  QrCode,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import { Button } from "@/app/features/Component/Swaps/ui/button";

import type {
  PaymentStatus,
} from "../types/payment";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface PayButtonProps {
  status?: PaymentStatus;
  disabled?: boolean;
  amount?: number;
  currency?: string;
  onClick?: () => void;
}

export default function PayButton({
  status = "idle",
  disabled = false,
  amount,
  currency,
  onClick,
}: PayButtonProps) {
  const loading =
    status === "pending" ||
    status === "confirming";

  const success =
    status === "success";

  const failed =
    status === "failed";

  let buttonLabel =
    "Generate Payment";

  if (
    amount !== undefined &&
    currency
  ) {
    buttonLabel = `Generate Payment • ${amount.toLocaleString(
      "id-ID",
    )} ${currency}`;
  }

  let loadingLabel =
    "Preparing Payment...";

  if (
    status ===
    "confirming"
  ) {
    loadingLabel =
      "Confirming Transaction...";
  }

  return (
    <div className={`${orbitron.className} space-y-4`}>
      <Button
        onClick={onClick}
        disabled={
          disabled ||
          loading ||
          success
        }
        className="h-14 w-full rounded-2xl text-base font-semibold shadow-lg"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            {loadingLabel}
          </>
        ) : success ? (
          <>
            <CheckCircle2 className="mr-2 h-5 w-5 text-green-500" />
            Payment Successful
          </>
        ) : failed ? (
          <>
            <XCircle className="mr-2 h-5 w-5 text-red-500" />
            Generate Again
          </>
        ) : (
          <>
            <QrCode className="mr-2 h-5 w-5" />
            {buttonLabel}
            <ArrowRight className="ml-2 h-5 w-5" />
          </>
        )}
      </Button>

      <div className="rounded-xl border border-gray-200 bg-muted/40 p-3 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-green-500" />
          <span className="text-sm font-medium text-foreground">
            Secure On-Chain Payment
          </span>
        </div>

        <p className="mt-1 text-xs text-muted-foreground">
          Enter the payment amount, generate a QR Code,
          then let the customer scan it using a supported
          crypto wallet. Funds are transferred securely
          through the blockchain.
        </p>
      </div>
    </div>
  );
}