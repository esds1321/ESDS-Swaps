"use client";

import { Orbitron } from "next/font/google";
import {
  CalendarClock,
  Coins,
  FileText,
  Hash,
  Receipt,
  Store,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/features/Component/Swaps/ui/dialog";

import {
  Badge,
} from "@/app/features/Component/Swaps/ui/badge";

import {
  Separator,
} from "@/app/features/Component/Swaps/ui/separator";

import type {
  Invoice,
} from "../types/invoice";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface InvoiceDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  invoice?: Invoice;

  merchantName?: string;
}

export default function InvoiceDialog({
  open,
  onOpenChange,
  invoice,
  merchantName,
}: InvoiceDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className={`${orbitron.className} max-w-lg rounded-3xl`}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-bold tracking-wide sm:text-lg">
            <Receipt className="h-5 w-5 shrink-0" />
            Invoice Payment
          </DialogTitle>
        </DialogHeader>

        {!invoice ? (
          <div className="py-10 text-center text-xs font-medium tracking-wide text-muted-foreground sm:text-sm">
            Invoice tidak ditemukan.
          </div>
        ) : (
          <div className="space-y-5">
            <div className="rounded-2xl border p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-wider text-muted-foreground">
                    Invoice
                  </p>

                  <h3 className="mt-0.5 truncate text-sm font-bold tracking-wide sm:text-base">
                    {invoice.id}
                  </h3>
                </div>

                <Badge className={`${orbitron.className} shrink-0 text-[10px] font-bold tracking-wider`}>
                  {invoice.status.toUpperCase()}
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-medium tracking-normal text-muted-foreground">
                  <Store className="h-4 w-4 shrink-0" />
                  Merchant
                </div>

                <span className="truncate font-semibold tracking-wide">
                  {merchantName ?? "-"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-medium tracking-normal text-muted-foreground">
                  <Hash className="h-4 w-4 shrink-0" />
                  Invoice ID
                </div>

                <span className="truncate font-semibold tracking-wide">
                  {invoice.id}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-medium tracking-normal text-muted-foreground">
                  <Coins className="h-4 w-4 shrink-0" />
                  Amount
                </div>

                <span className="shrink-0 font-bold tracking-wide">
                  {invoice.amount.toLocaleString(
                    "id-ID",
                  )}{" "}
                  {invoice.currency}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-medium tracking-normal text-muted-foreground">
                  <FileText className="h-4 w-4 shrink-0" />
                  Token
                </div>

                <span className="font-semibold tracking-wide">
                  {invoice.token}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-medium tracking-normal text-muted-foreground">
                  Network
                </span>

                <Badge
                  variant="secondary"
                  className={`${orbitron.className} text-[10px] font-bold tracking-wider`}
                >
                  {invoice.network}
                </Badge>
              </div>

              {invoice.description && (
                <div className="space-y-2">
                  <span className="text-xs font-medium tracking-wider text-muted-foreground">
                    Description
                  </span>

                  <div className="rounded-xl border bg-muted/30 p-3 text-xs font-medium leading-relaxed tracking-normal">
                    {invoice.description}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-medium tracking-normal text-muted-foreground">
                  <CalendarClock className="h-4 w-4 shrink-0" />
                  Expired
                </div>

                <span className="text-right text-xs font-medium tracking-wider">
                  {new Date(
                    invoice.expiresAt,
                  ).toLocaleString(
                    "id-ID",
                  )}
                </span>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}