import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { getAddress, isAddress } from "viem";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { REWARDS_CHAIN_ID } from "@/lib/rewards/auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");

    if (!origin || origin !== request.nextUrl.origin) {
      return NextResponse.json(
        { success: false, message: "Invalid origin" },
        { status: 403 }
      );
    }

    const body = await request.json();

    if (!body.address || !isAddress(body.address)) {
      return NextResponse.json(
        { success: false, message: "Invalid wallet address" },
        { status: 400 }
      );
    }

    const address = getAddress(body.address);
    const nonce = randomBytes(16).toString("hex");

    const issuedAt = new Date();
    const expiresAt = new Date(
      issuedAt.getTime() + 5 * 60 * 1000
    );

    const message = [
      `${new URL(origin).host} wants you to sign in with your Ethereum account:`,
      address,
      "",
      "Sign in to ESDS Rewards. This signature does not authorize transactions.",
      "",
      `URI: ${origin}`,
      "Version: 1",
      `Chain ID: ${REWARDS_CHAIN_ID}`,
      `Nonce: ${nonce}`,
      `Issued At: ${issuedAt.toISOString()}`,
      `Expiration Time: ${expiresAt.toISOString()}`,
    ].join("\n");

    const { error } = await supabaseAdmin
      .from("wallet_nonces")
      .insert({
        wallet_address: address.toLowerCase(),
        nonce,
        expires_at: expiresAt.toISOString(),
      });

    if (error) {
      console.error("REWARDS NONCE ERROR:", error);

      return NextResponse.json(
        { success: false, message: "Could not create nonce" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      address,
      chainId: REWARDS_CHAIN_ID,
      nonce,
      message,
      expiresAt: expiresAt.toISOString(),
    });
  } catch (error) {
    console.error("REWARDS NONCE ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}