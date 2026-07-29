import { NextRequest, NextResponse } from "next/server";

interface CancelRequest {
  orderId: string;
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as CancelRequest;

    const { orderId } = body;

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
     * await core.transaction.cancel(orderId);
     */

    return NextResponse.json({
      success: true,

      transaction: {
        orderId,

        transactionStatus:
          "cancel",

        cancelledAt:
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

  return NextResponse.json({
    service: "Midtrans Cancel",

    orderId,

    supported: true,

    environment:
      process.env.NODE_ENV,

    timestamp:
      new Date().toISOString(),
  });
}