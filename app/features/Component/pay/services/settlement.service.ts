"use client";

export type SettlementStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled";

export interface SettlementRequest {
  invoiceId: string;

  merchantId: string;

  txHash: string;

  network: string;

  token: string;

  amount: number;

  receiver: string;
}

export interface Settlement {
  id: string;

  invoiceId: string;

  merchantId: string;

  txHash: string;

  network: string;

  token: string;

  amount: number;

  receiver: string;

  confirmations: number;

  requiredConfirmations: number;

  status: SettlementStatus;

  settledAt?: Date;
}

class SettlementService {
  private settlements: Settlement[] = [];

  async create(
    request: SettlementRequest
  ): Promise<Settlement> {
    await this.delay();

    const settlement: Settlement = {
      id: `SET-${Date.now()}`,

      invoiceId: request.invoiceId,

      merchantId: request.merchantId,

      txHash: request.txHash,

      network: request.network,

      token: request.token,

      amount: request.amount,

      receiver: request.receiver,

      confirmations: 0,

      requiredConfirmations: 2,

      status: "pending",
    };

    this.settlements.unshift(settlement);

    return settlement;
  }

  async getById(
    id: string
  ): Promise<Settlement | undefined> {
    await this.delay();

    return this.settlements.find(
      (item) => item.id === id
    );
  }

  async getByTxHash(
    txHash: string
  ): Promise<Settlement | undefined> {
    await this.delay();

    return this.settlements.find(
      (item) => item.txHash === txHash
    );
  }

  async updateStatus(
    id: string,
    status: SettlementStatus
  ): Promise<boolean> {
    await this.delay();

    const settlement =
      this.settlements.find(
        (item) => item.id === id
      );

    if (!settlement) {
      return false;
    }

    settlement.status = status;

    if (status === "completed") {
      settlement.settledAt =
        new Date();
    }

    return true;
  }

  async addConfirmation(
    id: string
  ): Promise<number> {
    await this.delay();

    const settlement =
      this.settlements.find(
        (item) => item.id === id
      );

    if (!settlement) {
      return 0;
    }

    settlement.confirmations++;

    if (
      settlement.confirmations >=
      settlement.requiredConfirmations
    ) {
      settlement.status =
        "completed";

      settlement.settledAt =
        new Date();
    }

    return settlement.confirmations;
  }

  async verify(
    id: string
  ): Promise<boolean> {
    await this.delay();

    const settlement =
      this.settlements.find(
        (item) => item.id === id
      );

    if (!settlement) {
      return false;
    }

    return settlement.status !== "failed";
  }

  async complete(
    id: string
  ): Promise<boolean> {
    return this.updateStatus(
      id,
      "completed"
    );
  }

  async fail(
    id: string
  ): Promise<boolean> {
    return this.updateStatus(
      id,
      "failed"
    );
  }

  async cancel(
    id: string
  ): Promise<boolean> {
    return this.updateStatus(
      id,
      "cancelled"
    );
  }

  async pending(): Promise<
    Settlement[]
  > {
    await this.delay();

    return this.settlements.filter(
      (item) =>
        item.status === "pending"
    );
  }

  async completed(): Promise<
    Settlement[]
  > {
    await this.delay();

    return this.settlements.filter(
      (item) =>
        item.status === "completed"
    );
  }

  async totalSettled(): Promise<number> {
    await this.delay();

    return this.settlements
      .filter(
        (item) =>
          item.status === "completed"
      )
      .reduce(
        (sum, item) =>
          sum + item.amount,
        0
      );
  }

  async clear() {
    await this.delay();

    this.settlements = [];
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

export const settlementService =
  new SettlementService();