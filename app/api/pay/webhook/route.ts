import { NextRequest, NextResponse } from "next/server";

interface WebhookPayload {
  event: string;

  paymentId: string;

  invoiceId: string;

  merchantId: string;

  txHash?: string;

  status:
    | "pending"
    | "success"
    | "failed"
    | "cancelled";

  amount?: number;

  token?: string;

  network?: string;

  signature?: string;
}

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as WebhookPayload;

    const {
      event,
      paymentId,
      invoiceId,
      merchantId,
      txHash,
      status,
      amount,
      token,
      network,
    } = body;

    if (
      !paymentId ||
      !invoiceId ||
      !merchantId ||
      !status
    ) {
      return NextResponse.json(
        {
          success: false,

          message:
            "Invalid webhook payload.",
        },
        {
          status: 400,
        },
      );
    }

    /**
     * TODO
     * Verify Signature
     */

    /**
     * TODO
     * Update Payment
     */

    /**
     * TODO
     * Update Invoice
     */

    /**
     * TODO
     * Create History
     */

    /**
     * TODO
     * Trigger Settlement
     */

    return NextResponse.json({
      success: true,

      received: true,

      event,

      payment: {
        paymentId,

        invoiceId,

        merchantId,

        status,

        txHash,

        amount,

        token,

        network,
      },

      processedAt:
        new Date().toISOString(),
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

export async function GET() {
  return NextResponse.json({
    service: "ESDS Pay Webhook",

    status: "online",

    version: "1.0.0",

    timestamp:
      new Date().toISOString(),
  });
}