"use client";

export type MidtransEnvironment =
  | "sandbox"
  | "production";

export type MidtransTransactionStatus =
  | "pending"
  | "settlement"
  | "capture"
  | "deny"
  | "cancel"
  | "expire"
  | "failure";

export interface MidtransConfig {
  clientKey: string;

  serverKey: string;

  environment: MidtransEnvironment;
}

export interface CreateQRISRequest {
  orderId: string;

  grossAmount: number;

  customerName?: string;

  customerEmail?: string;

  customerPhone?: string;
}

export interface MidtransQRIS {
  orderId: string;

  transactionId: string;

  qrString: string;

  actions: {
    name: string;

    url: string;
  }[];

  status: MidtransTransactionStatus;

  expiredAt?: string;
}

class MidtransService {
  private config?: MidtransConfig;

  configure(
    config: MidtransConfig
  ) {
    this.config = config;
  }

  get isConfigured() {
    return !!this.config;
  }

  async createQRIS(
    request: CreateQRISRequest
  ): Promise<MidtransQRIS> {
    await this.delay();

    return {
      orderId: request.orderId,

      transactionId: crypto.randomUUID(),

      qrString:
        "0002010102112669MIDTRANS-QRIS-DEMO",

      actions: [
        {
          name: "generate-qr-code",

          url:
            "/api/mock/qris.png",
        },
      ],

      status: "pending",

      expiredAt: new Date(
        Date.now() +
          15 * 60 * 1000
      ).toISOString(),
    };
  }

  async transactionStatus(
    orderId: string
  ): Promise<MidtransTransactionStatus> {
    await this.delay();

    console.log(
      "Check Midtrans:",
      orderId
    );

    return "pending";
  }

  async cancel(
    orderId: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Cancel:",
      orderId
    );

    return true;
  }

  async expire(
    orderId: string
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Expire:",
      orderId
    );

    return true;
  }

  async refund(
    orderId: string,
    amount: number
  ): Promise<boolean> {
    await this.delay();

    console.log(
      "Refund",
      orderId,
      amount
    );

    return true;
  }

  async ping(): Promise<boolean> {
    await this.delay();

    return this.isConfigured;
  }

  private delay(
    ms = 300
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

export const midtransService =
  new MidtransService();