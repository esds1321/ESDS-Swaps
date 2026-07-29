"use client";

import type {
  CreatePaymentRequest,
  Payment,
  PaymentReceipt,
} from "../types/payment";

class PaymentService {
  async create(
    request: CreatePaymentRequest,
  ): Promise<Payment> {
    await this.prepare(request);

    await this.sign();

    const receipt =
      await this.broadcast(
        request,
      );

    await this.confirm();

    return {
      id: receipt.paymentId,

      merchantId:
        request.merchantId,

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

      method:
        request.method,

      type:
        request.type ??
        "pay",

      receiver:
        request.receiver,

      walletAddress:
        request.receiver,

      txHash:
        receipt.txHash,

      blockNumber:
        receipt.blockNumber,

      explorerUrl:
        receipt.explorerUrl,

      description:
        request.description,

      createdAt:
        receipt.createdAt,

      completedAt:
        receipt.completedAt,

      status:
        receipt.status,
    };
  }

  async prepare(
    request: CreatePaymentRequest,
  ): Promise<CreatePaymentRequest> {
    await this.delay(500);

    return request;
  }

  async sign(): Promise<boolean> {
    await this.delay(800);

    return true;
  }

  async broadcast(
    request: CreatePaymentRequest,
  ): Promise<PaymentReceipt> {
    await this.delay(1200);

    const paymentId =
      `PAY-${Date.now()}`;

    const now =
      new Date().toISOString();

    const txHash =
      "0x9af7d67ef32b88b1dc5b8fa7718ec53fddcb217cf73f82d1";

    return {
      paymentId,

      invoiceId:
        request.invoiceId,

      merchantId:
        request.merchantId,

      merchantName:
        request.merchantName,

      amount:
        request.amount,

      currency:
        request.currency,

      token:
        request.token,

      network:
        request.network,

      txHash,

      blockNumber:
        12345678,

      explorerUrl:
        `https://basescan.org/tx/${txHash}`,

      createdAt: now,

      completedAt: now,

      status: "success",
    };
  }

  async confirm(): Promise<boolean> {
    await this.delay(1500);

    return true;
  }

  async cancel(
    paymentId: string,
  ): Promise<{
    id: string;
    status: "cancelled";
  }> {
    await this.delay(300);

    return {
      id: paymentId,

      status: "cancelled",
    };
  }

  private delay(
    ms = 300,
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

export const paymentService =
  new PaymentService();