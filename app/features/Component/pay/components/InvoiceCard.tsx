"use client";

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
    <Card className="rounded-2xl p-5">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-muted-foreground">
            Invoice
          </p>

          <h3 className="font-semibold">
            {invoice.id}
          </h3>

        </div>

        <Badge variant={badgeVariant}>
          {invoice.status.toUpperCase()}
        </Badge>

      </div>

      <div className="mt-6 grid gap-4">

        <div className="flex items-center gap-3">

          <CreditCard className="h-5 w-5 text-muted-foreground" />

          <div>

            <p className="text-xs text-muted-foreground">
              Amount
            </p>

            <p className="text-xl font-bold">
              {invoice.currency}{" "}
              {invoice.amount.toLocaleString()}
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <Wallet className="h-5 w-5 text-muted-foreground" />

          <div>

            <p className="text-xs text-muted-foreground">
              Payment Token
            </p>

            <p>
              {invoice.token}
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <Network className="h-5 w-5 text-muted-foreground" />

          <div>

            <p className="text-xs text-muted-foreground">
              Network
            </p>

            <p>
              {invoice.network}
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <FileText className="h-5 w-5 text-muted-foreground" />

          <div>

            <p className="text-xs text-muted-foreground">
              Description
            </p>

            <p>
              {invoice.description}
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <CalendarClock className="h-5 w-5 text-muted-foreground" />

          <div>

            <p className="text-xs text-muted-foreground">
              Expires
            </p>

            <p>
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