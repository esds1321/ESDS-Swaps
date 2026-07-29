import {
  NextRequest,
  NextResponse,
} from "next/server";

import type {
  PaymentStatus,
} from "@/app/features/Component/pay/types/payment";

interface HistoryRequest {
  id: string;

  invoiceId: string;

  merchantId: string;

  merchant: string;

  amount: number;

  currency: string;

  token: string;

  network: string;

  txHash?: string;

  type:
    | "pay"
    | "receive"
    | "refund";

  status: PaymentStatus;
}

export async function GET(
  request: NextRequest,
) {
  const { searchParams } = new URL(
    request.url,
  );

  const merchantId =
    searchParams.get("merchantId");

  return NextResponse.json({
    success: true,

    history: [
      {
        id: "PAY-1001",

        invoiceId: "INV-1001",

        merchantId:
          merchantId ??
          "MER-001",

        merchant:
          "Coffee Paradise",

        amount: 50000,

        currency: "IDR",

        token: "USDT",

        network: "Base",

        txHash:
          "0x7d31ab45b1b9cf20",

        type: "pay",

        status: "success",

        createdAt:
          new Date().toISOString(),
      },

      {
        id: "PAY-1002",

        invoiceId: "INV-1002",

        merchantId:
          merchantId ??
          "MER-002",

        merchant:
          "ESDS Store",

        amount: 150000,

        currency: "IDR",

        token: "USDC",

        network: "Ethereum",

        txHash:
          "0x912abccfe12345",

        type: "pay",

        status: "pending",

        createdAt:
          new Date().toISOString(),
      },
    ],
  });
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as HistoryRequest;

    const {
      id,
      invoiceId,
      merchantId,
      merchant,
      amount,
      currency,
      token,
      network,
      txHash,
      type,
      status,
    } = body;

    if (
      !id ||
      !invoiceId ||
      !merchantId
    ) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Invalid history request.",
        },
        {
          status: 400,
        },
      );
    }

    return NextResponse.json({
      success: true,

      history: {
        id,

        invoiceId,

        merchantId,

        merchant,

        amount,

        currency,

        token,

        network,

        txHash,

        type,

        status,

        createdAt:
          new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,

        message:
          error instanceof Error
            ? error.message
            : "Internal server error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(
  request: NextRequest,
) {
  const { searchParams } = new URL(
    request.url,
  );

  const id =
    searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      {
        success: false,

        message:
          "id is required.",
      },
      {
        status: 400,
      },
    );
  }

  return NextResponse.json({
    success: true,

    id,

    deleted: true,

    deletedAt:
      new Date().toISOString(),
  });
}