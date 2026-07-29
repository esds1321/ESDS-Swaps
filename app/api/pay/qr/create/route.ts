import { NextRequest, NextResponse } from "next/server";

import type {
  CreateQRRequest,
  QRCodeData,
  QRISResponse,
} from "@/app/features/Component/pay/types/qris";

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as CreateQRRequest;

    if (
      !body.merchantId ||
      !body.merchantName ||
      !body.invoiceId ||
      body.amount <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid QR request.",
        },
        {
          status: 400,
        },
      );
    }

    const expiresAt = new Date(
      Date.now() + 15 * 60 * 1000,
    ).toISOString();

    const payload =
      new URLSearchParams({
        merchantId:
          body.merchantId,

        merchantName:
          body.merchantName,

        invoiceId:
          body.invoiceId,

        amount:
          body.amount.toString(),

        currency:
          body.currency,

        token:
          body.token,

        network:
          body.network,
      });

    const qr: QRCodeData = {
      id: `QR-${Date.now()}`,

      provider: "ESDS",

      value:
        `esds://pay?${payload.toString()}`,

      image:
        `esds://qris/${body.invoiceId}`,

      payload: {
        merchantId:
          body.merchantId,

        merchantName:
          body.merchantName,

        invoiceId:
          body.invoiceId,

        amount:
          body.amount,

        currency:
          body.currency,

        token:
          body.token,

        network:
          body.network,
      },

      createdAt:
        new Date().toISOString(),

      expiresAt,

      status: "active",
    };

    const response: QRISResponse = {
      success: true,

      message:
        "QR Code created successfully.",

      qr,
    };

    return NextResponse.json(
      response,
      {
        status: 201,
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET() {
  return NextResponse.json({
    service: "ESDS QR Generator",

    provider: "ESDS",

    version: "1.0.0",

    status: "ready",

    timestamp:
      new Date().toISOString(),
  });
}