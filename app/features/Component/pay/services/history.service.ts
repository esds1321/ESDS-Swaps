"use client";

import type {
  Payment,
  PaymentStatus,
} from "../types/payment";

export interface HistoryFilter {
  status?: PaymentStatus;

  type?: Payment["type"];

  merchantName?: string;

  network?: string;

  token?: string;
}

class HistoryService {
  private history: Payment[] = [
    {
      id: "TX-001",

      merchantId: "ESDS-001",

      merchantName:
        "Coffee Paradise",

      invoiceId: "INV-001",

      amount: 50000,

      currency: "IDR",

      token: "USDT",

      network: "Base",

      method: "qr",

      type: "pay",

      walletAddress:
        "0x1234...5678",

      txHash:
        "0x95c7b5c5fbbdc77abfd1e72f52",

      createdAt:
        new Date().toISOString(),

      completedAt:
        new Date().toISOString(),

      status: "success",
    },
    {
      id: "TX-002",

      merchantId: "ESDS-002",

      merchantName:
        "ESDS Store",

      invoiceId: "INV-002",

      amount: 150000,

      currency: "IDR",

      token: "USDC",

      network: "Ethereum",

      method: "qr",

      type: "pay",

      walletAddress:
        "0x1234...5678",

      txHash:
        "0xfd81d81cb0dbef8eab99",

      createdAt:
        new Date().toISOString(),

      status: "pending",
    },
  ];

  async getAll(): Promise<
    Payment[]
  > {
    await this.delay();

    return [...this.history];
  }

  async getById(
    id: string,
  ): Promise<
    Payment | undefined
  > {
    await this.delay();

    return this.history.find(
      (item) => item.id === id,
    );
  }

  async getByInvoice(
    invoiceId: string,
  ): Promise<
    Payment | undefined
  > {
    await this.delay();

    return this.history.find(
      (item) =>
        item.invoiceId ===
        invoiceId,
    );
  }

  async getByMerchant(
    merchantId: string,
  ): Promise<
    Payment[]
  > {
    await this.delay();

    return this.history.filter(
      (item) =>
        item.merchantId ===
        merchantId,
    );
  }

  async filter(
    filter: HistoryFilter,
  ): Promise<
    Payment[]
  > {
    await this.delay();

    return this.history.filter(
      (item) => {
        if (
          filter.status &&
          item.status !==
            filter.status
        ) {
          return false;
        }

        if (
          filter.type &&
          item.type !==
            filter.type
        ) {
          return false;
        }

        if (
          filter.network &&
          item.network !==
            filter.network
        ) {
          return false;
        }

        if (
          filter.token &&
          item.token !==
            filter.token
        ) {
          return false;
        }

        if (
          filter.merchantName &&
          !item.merchantName
            .toLowerCase()
            .includes(
              filter.merchantName.toLowerCase(),
            )
        ) {
          return false;
        }

        return true;
      },
    );
  }

  async add(
    payment: Payment,
  ): Promise<void> {
    await this.delay();

    this.history.unshift(
      payment,
    );
  }

  async updateStatus(
    id: string,
    status: PaymentStatus,
  ): Promise<boolean> {
    await this.delay();

    const payment =
      this.history.find(
        (item) =>
          item.id === id,
      );

    if (!payment) {
      return false;
    }

    payment.status = status;

    if (
      status === "success"
    ) {
      payment.completedAt =
        new Date().toISOString();
    }

    return true;
  }

  async remove(
    id: string,
  ): Promise<boolean> {
    await this.delay();

    const length =
      this.history.length;

    this.history =
      this.history.filter(
        (item) =>
          item.id !== id,
      );

    return (
      this.history.length <
      length
    );
  }

  async clear(): Promise<void> {
    await this.delay();

    this.history = [];
  }

  async latest(
    limit = 10,
  ): Promise<
    Payment[]
  > {
    await this.delay();

    return this.history.slice(
      0,
      limit,
    );
  }

  async totalPaid(): Promise<number> {
    await this.delay();

    return this.history
      .filter(
        (item) =>
          item.status ===
          "success",
      )
      .reduce(
        (sum, item) =>
          sum + item.amount,
        0,
      );
  }

  async totalTransaction(): Promise<number> {
    await this.delay();

    return this.history.length;
  }

  async totalSuccess(): Promise<number> {
    await this.delay();

    return this.history.filter(
      (item) =>
        item.status ===
        "success",
    ).length;
  }

  async totalPending(): Promise<number> {
    await this.delay();

    return this.history.filter(
      (item) =>
        item.status ===
        "pending",
    ).length;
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

export const historyService =
  new HistoryService();