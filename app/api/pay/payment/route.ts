import {
  NextRequest,
  NextResponse,
} from "next/server";

import type {
  Payment,
  CreatePaymentRequest,
} from "@/app/features/Component/pay/types/payment";

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as CreatePaymentRequest;

    const payment: Payment = {
      id: crypto.randomUUID(),

      invoiceId: body.invoiceId,

      merchantId: body.merchantId,

      merchantName: body.merchantName,

      amount: body.amount,

      currency: body.currency,

      token: body.token,

      network: body.network,

      method: body.method,

      type: body.type ?? "pay",

      txHash: `0x${crypto
        .randomUUID()
        .replace(/-/g, "")}`,

      walletAddress:
        "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",

      createdAt:
        new Date().toISOString(),

      status: "pending",
    };

    return NextResponse.json(
      {
        success: true,

        message:
          "Payment created successfully.",

        payment,
      },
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
            : "Internal server error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET(
  request: NextRequest,
) {
  const { searchParams } =
    new URL(request.url);

  const paymentId =
    searchParams.get("paymentId");

  if (!paymentId) {
    return NextResponse.json(
      {
        success: false,

        message:
          "paymentId is required.",
      },
      {
        status: 400,
      },
    );
  }

  const payment: Payment = {
    id: paymentId,

    invoiceId:
      "INV-20260728-0001",

    merchantId:
      "MER-001",

    merchantName:
      "Example Merchant",

    amount: 50000,

    currency: "IDR",

    token: "USDT",

    network: "Base",

    method: "wallet",

    type: "pay",

    txHash:
      "0x9af7d67ef32b88b1dc5b8fa7718ec53fddcb217cf73f82d1",

    walletAddress:
      "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",

    createdAt:
      new Date().toISOString(),

    completedAt:
      new Date().toISOString(),

    status: "success",
  };

  return NextResponse.json({
    success: true,

    message:
      "Payment loaded successfully.",

    payment,
  });
}

export async function PATCH(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as {
        paymentId: string;
        status?: Payment["status"];
        txHash?: string;
      };

    if (!body.paymentId) {
      return NextResponse.json(
        {
          success: false,

          message:
            "paymentId is required.",
        },
        {
          status: 400,
        },
      );
    }

    const payment: Payment = {
      id: body.paymentId,

      invoiceId:
        "INV-20260728-0001",

      merchantId:
        "MER-001",

      merchantName:
        "Example Merchant",

      amount: 50000,

      currency: "IDR",

      token: "USDT",

      network: "Base",

      method: "wallet",

      type: "pay",

      txHash:
        body.txHash ??
        "0x9af7d67ef32b88b1dc5b8fa7718ec53fddcb217cf73f82d1",

      walletAddress:
        "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",

      createdAt:
        new Date().toISOString(),

      completedAt:
        body.status === "success"
          ? new Date().toISOString()
          : undefined,

      status:
        body.status ??
        "confirming",
    };

    return NextResponse.json({
      success: true,

      message:
        "Payment updated successfully.",

      payment,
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
  const { searchParams } =
    new URL(request.url);

  const paymentId =
    searchParams.get("paymentId");

  if (!paymentId) {
    return NextResponse.json(
      {
        success: false,

        message:
          "paymentId is required.",
      },
      {
        status: 400,
      },
    );
  }

  const payment: Payment = {
    id: paymentId,

    invoiceId:
      "INV-20260728-0001",

    merchantId:
      "MER-001",

    merchantName:
      "Example Merchant",

    amount: 50000,

    currency: "IDR",

    token: "USDT",

    network: "Base",

    method: "wallet",

    type: "pay",

    createdAt:
      new Date().toISOString(),

    status: "cancelled",
  };

  return NextResponse.json({
    success: true,

    message:
      "Payment cancelled successfully.",

    payment,
  });
}