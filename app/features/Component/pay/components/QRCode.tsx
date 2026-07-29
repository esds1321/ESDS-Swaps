"use client";

import QRCodeGenerator from "react-qr-code";
import {
  Copy,
  Download,
  QrCode,
} from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";
import { Button } from "@/app/features/Component/Swaps/ui/button";

import type {
  QRCodeData,
} from "../types/qris";

interface QRCodeProps {
  qr?: QRCodeData;

  title?: string;

  size?: number;
}

export default function QRCode({
  qr,
  title = "Payment QR Code",
  size = 220,
}: QRCodeProps) {
  const handleCopy =
    async () => {
      if (!qr) {
        return;
      }

      await navigator.clipboard.writeText(
        qr.value,
      );
    };

  const handleDownload =
    () => {
      if (!qr) {
        return;
      }

      const svg =
        document.getElementById(
          "esds-qr",
        );

      if (!svg) {
        return;
      }

      const serializer =
        new XMLSerializer();

      const source =
        serializer.serializeToString(
          svg,
        );

      const blob =
        new Blob([source], {
          type: "image/svg+xml;charset=utf-8",
        });

      const url =
        URL.createObjectURL(
          blob,
        );

      const link =
        document.createElement(
          "a",
        );

      link.href = url;

      link.download = `${qr.id}.svg`;

      link.click();

      URL.revokeObjectURL(
        url,
      );
    };

  return (
    <Card className="rounded-2xl p-6">

      <div className="mb-6 text-center">

        <h2 className="text-xl font-semibold">
          {title}
        </h2>

        <p className="text-sm text-muted-foreground">
          Scan this QR using your crypto wallet
        </p>

      </div>

      {!qr ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-16">

          <QrCode className="mb-4 h-20 w-20 text-muted-foreground/40" />

          <h3 className="text-lg font-semibold">
            QR Code Not Generated
          </h3>

          <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground">
            Enter the payment amount and click
            <strong> Generate Payment</strong>.
            The payment QR Code will appear here.
          </p>

        </div>
      ) : (
        <>
          <div className="flex flex-col items-center">

            <div className="rounded-2xl bg-white p-5 shadow-lg">

              <QRCodeGenerator
                id="esds-qr"
                value={qr.value}
                size={size}
              />

            </div>

            <div className="mt-4 text-center">

              <h3 className="font-semibold">
                {qr.payload.merchantName}
              </h3>

              <p className="text-sm text-muted-foreground">
                {qr.payload.invoiceId}
              </p>

            </div>

          </div>

          <div className="mt-6 space-y-3 rounded-xl border bg-muted/40 p-4">

            <div className="flex justify-between">

              <span className="text-muted-foreground">
                Amount
              </span>

              <span className="font-medium">
                {qr.payload.amount.toLocaleString(
                  "id-ID",
                )}{" "}
                {qr.payload.currency}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-muted-foreground">
                Token
              </span>

              <span>
                {qr.payload.token}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-muted-foreground">
                Network
              </span>

              <span>
                {qr.payload.network}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-muted-foreground">
                Status
              </span>

              <span className="font-medium uppercase">
                {qr.status}
              </span>

            </div>

            {qr.expiresAt && (
              <div className="flex justify-between">

                <span className="text-muted-foreground">
                  Expires
                </span>

                <span>
                  {new Date(
                    qr.expiresAt,
                  ).toLocaleString(
                    "id-ID",
                  )}
                </span>

              </div>
            )}

          </div>

          <div className="mt-4 rounded-xl border bg-muted/40 p-3 break-all text-xs">

            {qr.value}

          </div>

          <div className="mt-6 flex gap-3">

            <Button
              variant="outline"
              className="flex-1"
              onClick={handleCopy}
            >
              <Copy className="mr-2 h-4 w-4" />

              Copy

            </Button>

            <Button
              className="flex-1"
              onClick={
                handleDownload
              }
            >
              <Download className="mr-2 h-4 w-4" />

              Download

            </Button>

          </div>
        </>
      )}

    </Card>
  );
}