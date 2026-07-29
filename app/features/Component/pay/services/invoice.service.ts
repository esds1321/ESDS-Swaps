"use client";

import type {
  Invoice,
  InvoiceResponse,
  CreateInvoiceRequest,
  UpdateInvoiceRequest,
} from "../types/invoice";

export interface InvoicesResponse {
  success: boolean;

  message: string;

  invoices: Invoice[];
}

class InvoiceService {
  private readonly baseUrl =
    "/api/pay/invoice";

  async getInvoice(
    invoiceId: string,
  ): Promise<InvoiceResponse> {
    const res = await fetch(
      `${this.baseUrl}?invoiceId=${invoiceId}`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch invoice.",
      );
    }

    return res.json();
  }

  async getAll(): Promise<InvoicesResponse> {
    const res = await fetch(
      this.baseUrl,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch invoices.",
      );
    }

    return res.json();
  }

  async create(
    data: CreateInvoiceRequest,
  ): Promise<InvoiceResponse> {
    const res = await fetch(
      this.baseUrl,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(data),
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to create invoice.",
      );
    }

    return res.json();
  }

  async update(
    invoiceId: string,
    data: UpdateInvoiceRequest,
  ): Promise<InvoiceResponse> {
    const res = await fetch(
      this.baseUrl,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          invoiceId,
          ...data,
        }),
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to update invoice.",
      );
    }

    return res.json();
  }

  async delete(
    invoiceId: string,
  ): Promise<{
    success: boolean;
    message: string;
  }> {
    const res = await fetch(
      `${this.baseUrl}?invoiceId=${invoiceId}`,
      {
        method: "DELETE",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to delete invoice.",
      );
    }

    return res.json();
  }

  async markAsPaid(
    invoiceId: string,
    txHash: string,
  ) {
    return this.update(
      invoiceId,
      {
        status: "paid",

        txHash,

        paidAt:
          new Date().toISOString(),
      },
    );
  }

  async cancel(
    invoiceId: string,
  ) {
    return this.update(
      invoiceId,
      {
        status: "cancelled",
      },
    );
  }

  async expire(
    invoiceId: string,
  ) {
    return this.update(
      invoiceId,
      {
        status: "expired",
      },
    );
  }
}

export const invoiceService =
  new InvoiceService();