"use client";

import type {
  QRCodeData,
  CreateQRRequest,
  QRISStatus,
} from "../types/qris";

class QRISService {
  private payments: QRCodeData[] = [];

  async create(
    request: CreateQRRequest,
  ): Promise<QRCodeData> {
    await this.delay();

    const qr: QRCodeData = {
      id: `QR-${Date.now()}`,

      provider: "ESDS",

      value:
        `000201010211ESDSPAY|${request.invoiceId}|${request.amount}`,

      image:
        `esds://qris/${request.invoiceId}`,

      payload: {
        merchantId: request.merchantId,

        merchantName:
          request.merchantName,

        invoiceId:
          request.invoiceId,

        amount:
          request.amount,

        currency:
          request.currency,

        token:
          request.token,

        network:
          request.network,
      },

      createdAt:
        new Date().toISOString(),

      expiresAt: new Date(
        Date.now() +
          15 * 60 * 1000,
      ).toISOString(),

      status: "active",
    };

    this.payments.unshift(qr);

    return qr;
  }

  async getById(
    id: string,
  ): Promise<
    QRCodeData | undefined
  > {
    await this.delay();

    return this.payments.find(
      (item) => item.id === id,
    );
  }

  async getByInvoice(
    invoiceId: string,
  ): Promise<
    QRCodeData | undefined
  > {
    await this.delay();

    return this.payments.find(
      (item) =>
        item.payload.invoiceId ===
        invoiceId,
    );
  }

  async updateStatus(
    id: string,
    status: QRISStatus,
  ): Promise<boolean> {
    await this.delay();

    const qr =
      this.payments.find(
        (item) => item.id === id,
      );

    if (!qr) {
      return false;
    }

    qr.status = status;

    return true;
  }

  async cancel(
    id: string,
  ) {
    return this.updateStatus(
      id,
      "cancelled",
    );
  }

  async expire(
    id: string,
  ) {
    return this.updateStatus(
      id,
      "expired",
    );
  }

  async paid(
    id: string,
  ) {
    return this.updateStatus(
      id,
      "paid",
    );
  }

  async validate(
    qr: QRCodeData,
  ): Promise<boolean> {
    if (
      qr.expiresAt &&
      new Date(
        qr.expiresAt,
      ) < new Date()
    ) {
      return false;
    }

    return (
      qr.status === "active"
    );
  }

  async list(): Promise<
    QRCodeData[]
  > {
    await this.delay();

    return [
      ...this.payments,
    ];
  }

  async remove(
    id: string,
  ): Promise<boolean> {
    await this.delay();

    const length =
      this.payments.length;

    this.payments =
      this.payments.filter(
        (item) => item.id !== id,
      );

    return (
      this.payments.length <
      length
    );
  }

  async clear() {
    await this.delay();

    this.payments = [];
  }

  private delay(
    ms = 250,
  ) {
    return new Promise<void>(
      (resolve) =>
        setTimeout(
          resolve,
          ms,
        ),
    );
  }
}

export const qrisService =
  new QRISService();