"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Clock3,
  ReceiptText,
} from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";
import { Badge } from "@/app/features/Component/Swaps/ui/badge";

import type {
  Payment,
} from "../types/payment";

import PaymentStatus from "./PaymentStatus";

interface HistoryCardProps {
  payment: Payment;
}

export default function HistoryCard({
  payment,
}: HistoryCardProps) {
  const isPay =
    payment.type === "pay";

  return (
    <Card className="rounded-2xl p-5 transition-all hover:shadow-lg">

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-4">

          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full ${
              isPay
                ? "bg-red-500/10"
                : "bg-green-500/10"
            }`}
          >
            {isPay ? (
              <ArrowUpRight className="h-6 w-6 text-red-500" />
            ) : (
              <ArrowDownLeft className="h-6 w-6 text-green-500" />
            )}
          </div>

          <div>

            <h3 className="font-semibold">
              {payment.merchantName}
            </h3>

            <p className="text-sm text-muted-foreground">
              {payment.invoiceId}
            </p>

          </div>

        </div>

        <PaymentStatus
          status={payment.status}
        />

      </div>

      <div className="mt-5 grid gap-3 text-sm">

        <div className="flex items-center justify-between">

          <span className="text-muted-foreground">
            Amount
          </span>

          <span className="font-semibold">
            {payment.currency}{" "}
            {payment.amount.toLocaleString()}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-muted-foreground">
            Token
          </span>

          <Badge variant="outline">
            {payment.token}
          </Badge>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-muted-foreground">
            Network
          </span>

          <Badge variant="secondary">
            {payment.network}
          </Badge>

        </div>

        {payment.txHash && (
          <div className="flex items-center justify-between">

            <span className="text-muted-foreground">
              Tx Hash
            </span>

            <span className="max-w-40 truncate font-mono text-xs">
              {payment.txHash}
            </span>

          </div>
        )}

      </div>

      <div className="mt-5 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">

        <div className="flex items-center gap-2">

          <Clock3 className="h-4 w-4" />

          {new Date(
            payment.createdAt,
          ).toLocaleString()}

        </div>

        <div className="flex items-center gap-2">

          <ReceiptText className="h-4 w-4" />

          {payment.type === "pay"
            ? "Payment"
            : payment.type ===
                "receive"
              ? "Receive"
              : "Refund"}

        </div>

      </div>

    </Card>
  );
}