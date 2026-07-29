import { NextRequest, NextResponse } from "next/server";

type TransactionStatus =
  | "pending"
  | "settlement"
  | "capture"
  | "deny"
  | "cancel"
  | "expire"
  | "failure";

interface StatusResponse {
  success: boolean;

  transaction: {
    orderId: string;

    transactionId: string;

    transactionStatus: TransactionStatus;

    paymentType: string;

    fraudStatus?: string;

    grossAmount: number;

    currency: string;

    transactionTime: string;

    settlementTime?: string;

    expiryTime?: string;
  };
}

export async function GET(
  request: NextRequest,
) {
  const { searchParams } = new URL(
    request.url,
  );

  const orderId =
    searchParams.get("orderId");

  if (!orderId) {
    return NextResponse.json(
      {
        success: false,

        message:
          "orderId is required.",
      },
      {
        status: 400,
      },
    );
  }

  /**
   * Production
   *
   * const status =
   * await core.transaction.status(orderId)
   */

  const response: StatusResponse = {
    success: true,

    transaction: {
      orderId,

      transactionId:
        crypto.randomUUID(),

      transactionStatus:
        "settlement",

      paymentType:
        "bank_transfer",

      fraudStatus:
        "accept",

      grossAmount: 50000,

      currency: "IDR",

      transactionTime:
        new Date().toISOString(),

      settlementTime:
        new Date().toISOString(),

      expiryTime: new Date(
        Date.now() +
          15 * 60 * 1000,
      ).toISOString(),
    },
  };

  return NextResponse.json(
    response,
  );
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      await request.json();

    const {
      orderId,
    } = body;

    if (!orderId) {
      return NextResponse.json(
        {
          success: false,

          message:
            "orderId is required.",
        },
        {
          status: 400,
        },
      );
    }

    /**
     * Production
     * return core.transaction.status(orderId)
     */

    return NextResponse.json({
      success: true,

      transaction: {
        orderId,

        transactionStatus:
          "pending",

        checkedAt:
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
            : "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}