"use client";

import { Orbitron } from "next/font/google";
import {
  CalendarClock,
  CreditCard,
  FileText,
  Wallet,
  Network,
} from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";
import { Badge } from "@/app/features/Component/Swaps/ui/badge";

import type {
  Invoice,
} from "../types/invoice";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export interface InvoiceCardProps {
  invoice: Invoice;
}

export default function InvoiceCard({
  invoice,
}: InvoiceCardProps) {
  const badgeVariant =
    invoice.status === "paid"
      ? "default"
      : invoice.status ===
        "expired"
      ? "destructive"
      : invoice.status ===
          "cancelled"
        ? "outline"
        : "secondary";

  return (
    <Card
      className={`
        ${orbitron.className}
        rounded-2xl p-5
      `}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wider text-muted-foreground">
            Invoice
          </p>

          <h3 className="mt-0.5 truncate text-sm font-bold tracking-wide sm:text-base">
            {invoice.id}
          </h3>
        </div>

        <Badge
          variant={badgeVariant}
          className={`${orbitron.className} shrink-0 text-[10px] font-bold tracking-wider`}
        >
          {invoice.status.toUpperCase()}
        </Badge>
      </div>

      <div className="mt-6 grid gap-4">
        <div className="flex items-center gap-3">
          <CreditCard className="h-5 w-5 shrink-0 text-muted-foreground" />

          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wider text-muted-foreground">
              Amount
            </p>

            <p className="mt-0.5 truncate text-lg font-bold tracking-wide sm:text-xl">
              {invoice.currency}{" "}
              {invoice.amount.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Wallet className="h-5 w-5 shrink-0 text-muted-foreground" />

          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wider text-muted-foreground">
              Payment Token
            </p>

            <p className="mt-0.5 truncate text-xs font-semibold tracking-wide sm:text-sm">
              {invoice.token}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Network className="h-5 w-5 shrink-0 text-muted-foreground" />

          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wider text-muted-foreground">
              Network
            </p>

            <p className="mt-0.5 truncate text-xs font-semibold tracking-wide sm:text-sm">
              {invoice.network}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-muted-foreground" />

          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wider text-muted-foreground">
              Description
            </p>

            <p className="mt-0.5 break-words text-xs font-medium leading-relaxed tracking-normal sm:text-sm">
              {invoice.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <CalendarClock className="h-5 w-5 shrink-0 text-muted-foreground" />

          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wider text-muted-foreground">
              Expires
            </p>

            <p className="mt-0.5 truncate text-xs font-medium tracking-wider sm:text-sm">
              {new Date(
                invoice.expiresAt,
              ).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}