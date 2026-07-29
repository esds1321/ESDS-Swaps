import { NextRequest, NextResponse } from "next/server";

interface SettlementRequest {
  paymentId: string;

  invoiceId: string;

  merchantId: string;

  merchantWallet: string;

  token: string;

  network: string;

  amount: number;
}

export async function GET(
  request: NextRequest,
) {
  const { searchParams } = new URL(
    request.url,
  );

  const settlementId =
    searchParams.get("settlementId");

  if (!settlementId) {
    return NextResponse.json(
      {
        success: false,

        message:
          "settlementId is required.",
      },
      {
        status: 400,
      },
    );
  }

  return NextResponse.json({
    success: true,

    settlement: {
      settlementId,

      paymentId: "PAY-1001",

      invoiceId: "INV-1001",

      merchantId: "MER-001",

      merchantWallet:
        "0xA12B34C56D78EF901234567890ABCDEF12345678",

      token: "USDT",

      network: "Base",

      amount: 3.08,

      txHash:
        "0x8e3fd64d6d8f2e19a72bce77d4d6b07e",

      status: "completed",

      settledAt:
        new Date().toISOString(),
    },
  });
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as SettlementRequest;

    const {
      paymentId,
      invoiceId,
      merchantId,
      merchantWallet,
      token,
      network,
      amount,
    } = body;

    if (
      !paymentId ||
      !invoiceId ||
      !merchantId ||
      !merchantWallet ||
      amount <= 0
    ) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Invalid settlement request.",
        },
        {
          status: 400,
        },
      );
    }

    const settlementId =
      `SET-${Date.now()}`;

    const txHash = `0x${crypto
      .randomUUID()
      .replace(/-/g, "")}`;

    return NextResponse.json({
      success: true,

      settlement: {
        settlementId,

        paymentId,

        invoiceId,

        merchantId,

        merchantWallet,

        token,

        network,

        amount,

        txHash,

        status: "processing",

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

export async function PATCH(
  request: NextRequest,
) {
  try {
    const body = await request.json();

    const {
      settlementId,
      status,
    } = body;

    if (!settlementId) {
      return NextResponse.json(
        {
          success: false,

          message:
            "settlementId is required.",
        },
        {
          status: 400,
        },
      );
    }

    return NextResponse.json({
      success: true,

      settlement: {
        settlementId,

        status:
          status ?? "completed",

        updatedAt:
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

  const settlementId =
    searchParams.get("settlementId");

  if (!settlementId) {
    return NextResponse.json(
      {
        success: false,

        message:
          "settlementId is required.",
      },
      {
        status: 400,
      },
    );
  }

  return NextResponse.json({
    success: true,

    settlementId,

    cancelled: true,

    cancelledAt:
      new Date().toISOString(),
  });
}