import { NextRequest, NextResponse } from "next/server";

import type {
  CreateMerchantRequest,
  Merchant,
  MerchantResponse,
  MerchantsResponse,
  UpdateMerchantRequest,
} from "@/app/features/Component/pay/types/merchant";

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      (await request.json()) as CreateMerchantRequest;

    const merchant: Merchant = {
      id: `MER-${Date.now()}`,

      name: body.name,

      category: body.category,

      description: body.description,

      logo: "",

      banner: "",

      location: body.location,

      address: body.address,

      website: body.website,

      email: body.email,

      phone: body.phone,

      walletAddress:
        body.walletAddress,

      verified: false,

      online: false,

      acceptingPayments: false,

      supportedNetworks: [],

      supportedTokens: [],

      createdAt:
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString(),
    };

    const response: MerchantResponse = {
      success: true,

      message:
        "Merchant created successfully.",

      merchant,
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

  const merchantId =
    searchParams.get(
      "merchantId",
    );

  /**
   * GET ALL
   */

  if (!merchantId) {
    const response: MerchantsResponse =
      {
        success: true,

        message:
          "Merchant list loaded.",

        merchants: [],
      };

    return NextResponse.json(
      response,
    );
  }

  /**
   * GET ONE
   */

  const merchant: Merchant = {
    id: merchantId,

    name: "Coffee Paradise",

    category: "Coffee Shop",

    description:
      "Premium Coffee & Dessert",

    logo: "",

    banner: "",

    location: "Jakarta",

    address:
      "Jl. Sudirman No.88",

    website:
      "https://coffee.example",

    email:
      "merchant@example.com",

    phone:
      "+62 81234567890",

    walletAddress:
      "0x5A92...8c91",

    verified: true,

    online: true,

    acceptingPayments: true,

    supportedNetworks: [
      "Base",
      "Ethereum",
    ],

    supportedTokens: [
      "USDT",
      "USDC",
      "ETH",
    ],

    createdAt:
      new Date().toISOString(),

    updatedAt:
      new Date().toISOString(),
  };

  const response: MerchantResponse =
    {
      success: true,

      message:
        "Merchant loaded successfully.",

      merchant,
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
      (await request.json()) as UpdateMerchantRequest & {
        merchantId: string;
      };

    if (!body.merchantId) {
      return NextResponse.json(
        {
          success: false,

          message:
            "merchantId is required.",
        },
        {
          status: 400,
        },
      );
    }

    const merchant: Merchant = {
      id: body.merchantId,

      name:
        body.name ??
        "Coffee Paradise",

      category:
        body.category ??
        "Coffee Shop",

      description:
        body.description,

      logo: body.logo,

      banner: body.banner,

      location:
        body.location ??
        "Jakarta",

      address:
        body.address,

      website:
        body.website,

      email: body.email,

      phone: body.phone,

      walletAddress:
        body.walletAddress,

      verified:
        body.verified ??
        true,

      online:
        body.online ??
        true,

      acceptingPayments:
        body.acceptingPayments ??
        true,

      supportedNetworks:
        body.supportedNetworks ??
        [
          "Base",
        ],

      supportedTokens:
        body.supportedTokens ??
        [
          "USDT",
        ],

      createdAt:
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString(),
    };

    const response: MerchantResponse =
      {
        success: true,

        message:
          "Merchant updated successfully.",

        merchant,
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

  const merchantId =
    searchParams.get(
      "merchantId",
    );

  if (!merchantId) {
    return NextResponse.json(
      {
        success: false,

        message:
          "merchantId is required.",
      },
      {
        status: 400,
      },
    );
  }

  return NextResponse.json({
    success: true,

    message:
      "Merchant deleted successfully.",

    merchantId,
  });
}