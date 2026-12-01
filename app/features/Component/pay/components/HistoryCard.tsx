"use client";

import { Orbitron } from "next/font/google";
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

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface HistoryCardProps {
  payment: Payment;
}

export default function HistoryCard({
  payment,
}: HistoryCardProps) {
  const isPay =
    payment.type === "pay";

  return (
    <Card
      className={`
        ${orbitron.className}
        rounded-2xl p-5 transition-all hover:shadow-lg
      `}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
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

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold tracking-wide sm:text-base">
              {payment.merchantName}
            </h3>

            <p className="mt-0.5 truncate text-xs font-medium tracking-wider text-muted-foreground">
              {payment.invoiceId}
            </p>
          </div>
        </div>

        <PaymentStatus
          status={payment.status}
        />
      </div>

      <div className="mt-5 grid gap-3 text-xs sm:text-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium tracking-normal text-muted-foreground">
            Amount
          </span>

          <span className="font-bold tracking-wide">
            {payment.currency}{" "}
            {payment.amount.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="font-medium tracking-normal text-muted-foreground">
            Token
          </span>

          <Badge
            variant="outline"
            className={`${orbitron.className} text-[11px] font-semibold tracking-wider`}
          >
            {payment.token}
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="font-medium tracking-normal text-muted-foreground">
            Network
          </span>

          <Badge
            variant="secondary"
            className={`${orbitron.className} text-[11px] font-semibold tracking-wider`}
          >
            {payment.network}
          </Badge>
        </div>

        {payment.txHash && (
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium tracking-normal text-muted-foreground">
              Tx Hash
            </span>

            <span className="max-w-40 truncate font-mono text-xs">
              {payment.txHash}
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t pt-4 text-[11px] font-medium tracking-wider text-muted-foreground">
        <div className="flex min-w-0 items-center gap-2">
          <Clock3 className="h-4 w-4 shrink-0" />

          <span className="truncate">
            {new Date(
              payment.createdAt,
            ).toLocaleString()}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2 font-semibold">
          <ReceiptText className="h-4 w-4 shrink-0" />

          <span>
            {payment.type === "pay"
              ? "Payment"
              : payment.type ===
                  "receive"
                ? "Receive"
                : "Refund"}
          </span>
        </div>
      </div>
    </Card>
  );
}