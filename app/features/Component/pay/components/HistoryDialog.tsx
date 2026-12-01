"use client";

import { Orbitron } from "next/font/google";
import {
  Copy,
  ExternalLink,
  ReceiptText,
  Wallet,
  Clock3,
  CheckCircle2,
  Loader2,
  XCircle,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/app/features/Component/Swaps/ui/dialog";

import { Button } from "@/app/features/Component/Swaps/ui/button";
import { Badge } from "@/app/features/Component/Swaps/ui/badge";
import { Separator } from "@/app/features/Component/Swaps/ui/separator";

import type { Payment } from "../types/payment";

import PaymentStatus from "./PaymentStatus";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface HistoryDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  payment?: Payment;
}

export default function HistoryDialog({
  open,
  onOpenChange,
  payment,
}: HistoryDialogProps) {
  if (!payment) {
    return null;
  }

  const copy = async (
    value?: string,
  ) => {
    if (!value) {
      return;
    }

    await navigator.clipboard.writeText(
      value,
    );
  };

  const statusIcon =
    payment.status ===
    "success" ? (
      <CheckCircle2 className="h-12 w-12 text-green-500" />
    ) : payment.status ===
      "pending" ||
      payment.status ===
        "confirming" ? (
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
    ) : payment.status ===
      "failed" ? (
      <XCircle className="h-12 w-12 text-red-500" />
    ) : (
      <ReceiptText className="h-12 w-12 text-muted-foreground" />
    );

  return (
    <Dialog
      open={open}
      onOpenChange={
        onOpenChange
      }
    >
      <DialogContent className={`${orbitron.className} max-w-xl rounded-3xl`}>
        <DialogHeader>
          <div className="flex flex-col items-center gap-3 text-center">
            {statusIcon}

            <DialogTitle className="text-xl font-bold tracking-wide sm:text-2xl">
              Transaction Detail
            </DialogTitle>

            <DialogDescription className="text-xs font-medium tracking-wide">
              Complete payment
              information.
            </DialogDescription>

            <PaymentStatus
              status={
                payment.status
              }
            />
          </div>
        </DialogHeader>

        <Separator />

        <div className="space-y-6">
          <div className="rounded-2xl border bg-muted/30 p-4">
            <div className="mb-3 flex items-center gap-2">
              <ReceiptText className="h-4 w-4 shrink-0" />

              <span className="text-xs font-bold tracking-wide sm:text-sm">
                Payment
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <Row
                label="Merchant"
                value={
                  payment.merchantName
                }
              />

              <Row
                label="Invoice"
                value={
                  payment.invoiceId
                }
              />

              <Row
                label="Amount"
                value={`${payment.currency} ${payment.amount.toLocaleString()}`}
              />

              <Row
                label="Token"
                value={
                  <Badge className={`${orbitron.className} text-[10px] font-bold tracking-wider`}>
                    {payment.token}
                  </Badge>
                }
              />

              <Row
                label="Network"
                value={
                  <Badge
                    variant="secondary"
                    className={`${orbitron.className} text-[10px] font-bold tracking-wider`}
                  >
                    {
                      payment.network
                    }
                  </Badge>
                }
              />

              <Row
                label="Method"
                value={
                  payment.method.toUpperCase()
                }
              />

              <Row
                label="Type"
                value={
                  payment.type.toUpperCase()
                }
              />
            </div>
          </div>

          <div className="rounded-2xl border bg-muted/30 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Wallet className="h-4 w-4 shrink-0" />

              <span className="text-xs font-bold tracking-wide sm:text-sm">
                Blockchain
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <Row
                label="Transaction"
                value={
                  <div className="flex items-center gap-2">
                    <span className="max-w-[220px] truncate font-mono text-xs">
                      {payment.txHash ??
                        "-"}
                    </span>

                    {payment.txHash && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() =>
                          copy(
                            payment.txHash,
                          )
                        }
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                }
              />

              <Row
                label="Block"
                value={
                  payment.blockNumber?.toString() ??
                  "-"
                }
              />

              <Row
                label="Receiver"
                value={
                  <span className="inline-block max-w-[220px] truncate font-mono text-xs">
                    {payment.receiver ??
                      "-"}
                  </span>
                }
              />

              <Row
                label="Wallet"
                value={
                  <span className="inline-block max-w-[220px] truncate font-mono text-xs">
                    {payment.walletAddress ??
                      "-"}
                  </span>
                }
              />
            </div>
          </div>

          <div className="rounded-2xl border bg-muted/30 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Clock3 className="h-4 w-4 shrink-0" />

              <span className="text-xs font-bold tracking-wide sm:text-sm">
                Timeline
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <Row
                label="Created"
                value={new Date(
                  payment.createdAt,
                ).toLocaleString()}
              />

              <Row
                label="Completed"
                value={
                  payment.completedAt
                    ? new Date(
                        payment.completedAt,
                      ).toLocaleString()
                    : "-"
                }
              />

              <Row
                label="Expires"
                value={
                  payment.expiresAt
                    ? new Date(
                        payment.expiresAt,
                      ).toLocaleString()
                    : "-"
                }
              />
            </div>
          </div>

          {payment.description && (
            <div className="rounded-2xl border bg-muted/30 p-4">
              <h4 className="mb-2 text-xs font-bold tracking-wide sm:text-sm">
                Description
              </h4>

              <p className="text-xs font-medium leading-relaxed tracking-normal text-muted-foreground sm:text-sm">
                {
                  payment.description
                }
              </p>
            </div>
          )}
        </div>

        <Separator />

        <div className="flex justify-end gap-3">
          {payment.explorerUrl && (
            <Button
              variant="outline"
              className={`${orbitron.className} text-xs font-semibold tracking-wider`}
            >
              <a
                href={
                  payment.explorerUrl
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center"
              >
                <ExternalLink className="mr-2 h-4 w-4 shrink-0" />
                Explorer
              </a>
            </Button>
          )}

          <Button
            onClick={() =>
              onOpenChange(false)
            }
            className={`${orbitron.className} text-xs font-semibold tracking-wider`}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface RowProps {
  label: string;

  value: React.ReactNode;
}

function Row({
  label,
  value,
}: RowProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="shrink-0 font-medium tracking-normal text-muted-foreground">
        {label}
      </span>

      <div className="min-w-0 text-right font-semibold tracking-wide">
        {value}
      </div>
    </div>
  );
}