import { NextRequest, NextResponse } from "next/server";

import type {
  Invoice,
  InvoiceResponse,
  InvoicesResponse,
  CreateInvoiceRequest,
  UpdateInvoiceRequest,
} from "@/app/features/Component/pay/types/invoice";

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as CreateInvoiceRequest;

    const invoice: Invoice = {
      id: `INV-${Date.now()}`,

      merchantId: body.merchantId,

      merchantName: body.merchantName,

      description: body.description,

      amount: body.amount,

      currency: body.currency,

      token: body.token,

      network: body.network,

      qrValue: "",

      txHash: "",

      createdAt:
        new Date().toISOString(),

      expiresAt: new Date(
        Date.now() +
          15 * 60 * 1000,
      ).toISOString(),

      paidAt: undefined,

      status: "pending",
    };

    const response: InvoiceResponse =
      {
        success: true,

        message:
          "Invoice created successfully.",

        invoice,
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

  const invoiceId =
    searchParams.get("invoiceId");

  /**
   * GET ALL
   */

  if (!invoiceId) {
    const response: InvoicesResponse =
      {
        success: true,

        message:
          "Invoice list loaded.",

        invoices: [],
      };

    return NextResponse.json(
      response,
    );
  }

  /**
   * GET ONE
   */

  const invoice: Invoice = {
    id: invoiceId,

    merchantId: "MER-001",

    merchantName:
      "Coffee Paradise",

    description:
      "Coffee & Dessert",

    amount: 50000,

    currency: "IDR",

    token: "USDT",

    network: "Base",

    qrValue: `esds://pay?invoice=${invoiceId}`,

    txHash: "",

    createdAt:
      new Date().toISOString(),

    expiresAt: new Date(
      Date.now() +
        10 * 60 * 1000,
    ).toISOString(),

    paidAt: undefined,

    status: "pending",
  };

  const response: InvoiceResponse =
    {
      success: true,

      message:
        "Invoice loaded successfully.",

      invoice,
    };

  return NextResponse.json(
    response,
  );
}

export async function PATCH(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as UpdateInvoiceRequest & {
        invoiceId: string;
      };

    if (!body.invoiceId) {
      return NextResponse.json(
        {
          success: false,

          message:
            "invoiceId is required.",
        },
        {
          status: 400,
        },
      );
    }

    const invoice: Invoice = {
      id: body.invoiceId,

      merchantId: "MER-001",

      merchantName:
        "Coffee Paradise",

      description:
        body.description ??
        "Coffee & Dessert",

      amount:
        body.amount ??
        50000,

      currency:
        body.currency ??
        "IDR",

      token:
        body.token ??
        "USDT",

      network:
        body.network ??
        "Base",

      qrValue:
        body.qrValue ??
        `esds://pay?invoice=${body.invoiceId}`,

      txHash:
        body.txHash,

      createdAt:
        new Date().toISOString(),

      expiresAt:
        body.expiresAt ??
        new Date(
          Date.now() +
            10 *
              60 *
              1000,
        ).toISOString(),

      paidAt:
        body.paidAt,

      status:
        body.status ??
        "pending",
    };

    const response: InvoiceResponse =
      {
        success: true,

        message:
          "Invoice updated successfully.",

        invoice,
      };

    return NextResponse.json(
      response,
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

export async function DELETE(
  request: NextRequest,
) {
  const { searchParams } =
    new URL(request.url);

  const invoiceId =
    searchParams.get("invoiceId");

  if (!invoiceId) {
    return NextResponse.json(
      {
        success: false,

        message:
          "invoiceId is required.",
      },
      {
        status: 400,
      },
    );
  }

  return NextResponse.json({
    success: true,

    message:
      "Invoice deleted successfully.",

    invoiceId,
  });
}