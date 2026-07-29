"use client";

import type {
  Merchant,
  MerchantResponse,
  MerchantsResponse,
  CreateMerchantRequest,
  UpdateMerchantRequest,
} from "../types/merchant";

class MerchantService {
  private readonly baseUrl =
    "/api/pay/merchant";

  async getMerchant(
    merchantId: string,
  ): Promise<MerchantResponse> {
    const res = await fetch(
      `${this.baseUrl}?merchantId=${merchantId}`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch merchant.",
      );
    }

    return res.json();
  }

  async getAll(): Promise<MerchantsResponse> {
    const res = await fetch(
      this.baseUrl,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch merchants.",
      );
    }

    return res.json();
  }

  async create(
    data: CreateMerchantRequest,
  ): Promise<MerchantResponse> {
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
        "Failed to create merchant.",
      );
    }

    return res.json();
  }

  async update(
    merchantId: string,
    data: UpdateMerchantRequest,
  ): Promise<MerchantResponse> {
    const res = await fetch(
      this.baseUrl,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          merchantId,
          ...data,
        }),
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to update merchant.",
      );
    }

    return res.json();
  }

  async delete(
    merchantId: string,
  ): Promise<{
    success: boolean;
    message: string;
  }> {
    const res = await fetch(
      `${this.baseUrl}?merchantId=${merchantId}`,
      {
        method: "DELETE",
      },
    );

    if (!res.ok) {
      throw new Error(
        "Failed to delete merchant.",
      );
    }

    return res.json();
  }

  async verify(
    merchantId: string,
  ) {
    return this.update(
      merchantId,
      {
        verified: true,
      },
    );
  }

  async setOnline(
    merchantId: string,
    online: boolean,
  ) {
    return this.update(
      merchantId,
      {
        online,
      },
    );
  }

  async enablePayments(
    merchantId: string,
  ) {
    return this.update(
      merchantId,
      {
        acceptingPayments: true,
      },
    );
  }

  async disablePayments(
    merchantId: string,
  ) {
    return this.update(
      merchantId,
      {
        acceptingPayments: false,
      },
    );
  }

  async supportedNetworks(
    merchantId: string,
  ): Promise<string[]> {
    const data =
      await this.getMerchant(
        merchantId,
      );

    return (
      data.merchant
        .supportedNetworks ?? []
    );
  }

  async supportedTokens(
    merchantId: string,
  ): Promise<string[]> {
    const data =
      await this.getMerchant(
        merchantId,
      );

    return (
      data.merchant
        .supportedTokens ?? []
    );
  }
}

export const merchantService =
  new MerchantService();