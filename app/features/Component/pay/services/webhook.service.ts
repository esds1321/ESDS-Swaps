"use client";

export type WebhookProvider =
  | "MIDTRANS"
  | "XENDIT"
  | "DANA"
  | "BLOCKCHAIN"
  | "ESDS";

export type WebhookStatus =
  | "pending"
  | "success"
  | "failed";

export interface WebhookPayload {
  id: string;

  provider: WebhookProvider;

  event: string;

  orderId?: string;

  invoiceId?: string;

  txHash?: string;

  amount?: number;

  token?: string;

  network?: string;

  raw: unknown;

  createdAt: Date;
}

export interface WebhookResult {
  success: boolean;

  status: WebhookStatus;

  message: string;
}

class WebhookService {
  private logs: WebhookPayload[] = [];

  async receive(
    payload: WebhookPayload
  ): Promise<WebhookResult> {
    await this.delay();

    this.logs.unshift(payload);

    console.log(
      "Webhook:",
      payload.provider,
      payload.event
    );

    return {
      success: true,

      status: "success",

      message:
        "Webhook processed successfully.",
    };
  }

  async verifySignature(
    signature: string,
    body: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Verify Signature",
      signature
    );

    // TODO:
    // Midtrans Signature
    // Xendit Callback Token
    // Blockchain Signature

    return true;
  }

  async processPayment(
    orderId: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Payment Completed:",
      orderId
    );

    return true;
  }

  async processSettlement(
    invoiceId: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Settlement:",
      invoiceId
    );

    return true;
  }

  async processRefund(
    invoiceId: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Refund:",
      invoiceId
    );

    return true;
  }

  async processExpired(
    invoiceId: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Expired:",
      invoiceId
    );

    return true;
  }

  async processCancelled(
    invoiceId: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Cancelled:",
      invoiceId
    );

    return true;
  }

  async getLogs(): Promise<
    WebhookPayload[]
  > {
    await this.delay();

    return [...this.logs];
  }

  async getByOrderId(
    orderId: string
  ): Promise<
    WebhookPayload | undefined
  > {
    await this.delay();

    return this.logs.find(
      (item) =>
        item.orderId === orderId
    );
  }

  async getByInvoiceId(
    invoiceId: string
  ): Promise<
    WebhookPayload | undefined
  > {
    await this.delay();

    return this.logs.find(
      (item) =>
        item.invoiceId ===
        invoiceId
    );
  }

  async clearLogs(): Promise<void> {
    await this.delay();

    this.logs = [];
  }

  private delay(
    ms = 250
  ) {
    return new Promise<void>(
      (resolve) =>
        setTimeout(
          resolve,
          ms
        )
    );
  }
}

export const webhookService =
  new WebhookService();