import { NextRequest, NextResponse } from "next/server";

import type {
  QRISPayload,
  QRScanResult,
} from "@/app/features/Component/pay/types/qris";

interface DecodeQRRequest {
  value: string;
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as DecodeQRRequest;

    if (!body.value) {
      return NextResponse.json(
        {
          success: false,
          message: "QR value is required.",
        },
        {
          status: 400,
        },
      );
    }

    if (
      !body.value.startsWith(
        "esds://pay?",
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid ESDS QR format.",
        },
        {
          status: 400,
        },
      );
    }

    const query = body.value.replace(
      "esds://pay?",
      "",
    );

    const params =
      new URLSearchParams(query);

    const payload: QRISPayload = {
      merchantId:
        params.get(
          "merchantId",
        ) ?? "",

      merchantName:
        params.get(
          "merchantName",
        ) ?? "",

      invoiceId:
        params.get(
          "invoiceId",
        ) ?? "",

      amount: Number(
        params.get(
          "amount",
        ) ?? 0,
      ),

      currency:
        params.get(
          "currency",
        ) ?? "",

      token:
        params.get(
          "token",
        ) ?? "",

      network:
        params.get(
          "network",
        ) ?? "",
    };

    const result: QRScanResult = {
      raw: body.value,

      payload,

      scannedAt:
        new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,

      message:
        "QR Code decoded successfully.",

      result,
    });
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
    service: "ESDS QR Decoder",

    provider: "ESDS",

    supportedFormats: [
      "esds://pay",
    ],

    version: "1.0.0",

    status: "ready",

    timestamp:
      new Date().toISOString(),
  });
}