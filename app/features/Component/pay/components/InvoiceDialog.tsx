"use client";

import {
  CalendarClock,
  Coins,
  FileText,
  Hash,
  Receipt,
  Store,
} from "lucide-react";

import {
  Button,
} from "@/app/features/Component/Swaps/ui/button";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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

  <DialogContent className="max-w-lg">

    <DialogHeader>

      <DialogTitle className="flex items-center gap-2">

        <Receipt className="h-5 w-5" />

        Invoice Payment

      </DialogTitle>

    </DialogHeader>

        {!invoice ? (
          <div className="py-10 text-center text-sm text-muted-foreground">
            Invoice tidak ditemukan.
          </div>
        ) : (
          <div className="space-y-5">

            <div className="rounded-2xl border p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-xs text-muted-foreground">
                    Invoice
                  </p>

                  <h3 className="font-semibold">
                    {invoice.id}
                  </h3>

                </div>

                <Badge>
                  {invoice.status.toUpperCase()}
                </Badge>

              </div>

            </div>

            <Separator />

            <div className="space-y-4 text-sm">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <Store className="h-4 w-4" />

                  Merchant

                </div>

                <span className="font-medium">
                  {merchantName}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <Hash className="h-4 w-4" />

                  Invoice ID

                </div>

                <span>
                  {invoice.id}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <Coins className="h-4 w-4" />

                  Amount

                </div>

                <span className="font-semibold">
                  {invoice.amount.toLocaleString(
                    "id-ID",
                  )}{" "}
                  {invoice.currency}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <FileText className="h-4 w-4" />

                  Token

                </div>

                <span>
                  {invoice.token}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span>
                  Network
                </span>

                <Badge variant="secondary">
                  {invoice.network}
                </Badge>

              </div>

              {invoice.description && (

                <div className="space-y-2">

                  <span className="text-muted-foreground">
                    Description
                  </span>

                  <div className="rounded-xl border bg-muted/30 p-3">
                    {invoice.description}
                  </div>

                </div>

              )}

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <CalendarClock className="h-4 w-4" />

                  Expired

                </div>

                <span>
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