import { NextRequest, NextResponse } from "next/server";

interface SnapRequest {
  orderId: string;

  amount: number;

  customer: {
    firstName: string;

    lastName?: string;

    email: string;

    phone?: string;
  };

  items?: {
    id: string;

    name: string;

    price: number;

    quantity: number;
  }[];
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as SnapRequest;

    const {
      orderId,
      amount,
      customer,
      items,
    } = body;

    if (
      !orderId ||
      amount <= 0 ||
      !customer?.firstName ||
      !customer?.email
    ) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Invalid snap request.",
        },
        {
          status: 400,
        },
      );
    }

    /**
     * Production:
     *
     * const transaction = await snap.createTransaction(...)
     */

    const snapToken = crypto.randomUUID();

    const redirectUrl =
      `https://app.sandbox.midtrans.com/snap/v4/redirection/${snapToken}`;

    return NextResponse.json({
      success: true,

      snap: {
        token: snapToken,

        redirectUrl,

        orderId,

        amount,

        customer,

        items,

        expiresAt: new Date(
          Date.now() + 15 * 60 * 1000,
        ).toISOString(),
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

export async function GET() {
  return NextResponse.json({
    service: "Midtrans Snap",

    environment:
      process.env.NODE_ENV,

    status: "ready",

    provider: "Midtrans",

    timestamp:
      new Date().toISOString(),
  });
}