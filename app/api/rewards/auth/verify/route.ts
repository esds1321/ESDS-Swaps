import { NextRequest, NextResponse } from "next/server";

import {
  getAddress,
  isAddress,
  verifyMessage,
  type Hex,
} from "viem";

import { supabaseAdmin } from "@/lib/supabase/admin";

import {
  createSession,
  REWARDS_CHAIN_ID,
  REWARDS_COOKIE_NAME,
  SESSION_DURATION,
} from "@/lib/rewards/auth";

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

    const { address: inputAddress, message, signature } = body;

    if (
      !inputAddress ||
      !isAddress(inputAddress) ||
      typeof message !== "string" ||
      typeof signature !== "string" ||
      !/^0x[0-9a-fA-F]+$/.test(signature) ||
      signature.length !== 132
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid authentication data" },
        { status: 400 }
      );
    }

    const address = getAddress(inputAddress);

    const lines = message.split("\n");

    if (lines.length !== 11) {
      return NextResponse.json(
        { success: false, message: "Invalid SIWE message" },
        { status: 400 }
      );
    }

    const domain = request.nextUrl.host;

    if (
      lines[0] !== `${domain} wants you to sign in with your Ethereum account:` ||
      lines[1] !== address ||
      lines[2] !== "" ||
      lines[3] !== "Sign in to ESDS Rewards. This signature does not authorize transactions." ||
      lines[4] !== "" ||
      lines[5] !== `URI: ${origin}` ||
      lines[6] !== "Version: 1" ||
      lines[7] !== `Chain ID: ${REWARDS_CHAIN_ID}`
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid authentication message" },
        { status: 400 }
      );
    }

    const nonceMatch = lines[8].match(/^Nonce: ([a-f0-9]{32})$/);
    const issuedMatch = lines[9].match(/^Issued At: (.+)$/);
    const expiresMatch = lines[10].match(/^Expiration Time: (.+)$/);

    if (!nonceMatch || !issuedMatch || !expiresMatch) {
      return NextResponse.json(
        { success: false, message: "Invalid nonce or timestamp" },
        { status: 400 }
      );
    }

    const nonce = nonceMatch[1];
    const issuedAt = Date.parse(issuedMatch[1]);
    const expiresAt = Date.parse(expiresMatch[1]);

    const now = Date.now();

    if (
      !Number.isFinite(issuedAt) ||
      !Number.isFinite(expiresAt) ||
      issuedAt > now + 30_000 ||
      expiresAt <= now ||
      expiresAt <= issuedAt ||
      expiresAt - issuedAt > 5 * 60 * 1000
    ) {
      return NextResponse.json(
        { success: false, message: "Authentication message expired" },
        { status: 401 }
      );
    }

    const { data: nonceRecord, error: nonceError } =
      await supabaseAdmin
        .from("wallet_nonces")
        .select("id, wallet_address, nonce, expires_at, used_at")
        .eq("nonce", nonce)
        .eq("wallet_address", address.toLowerCase())
        .is("used_at", null)
        .gt("expires_at", new Date().toISOString())
        .maybeSingle();

    if (nonceError || !nonceRecord) {
      return NextResponse.json(
        { success: false, message: "Nonce invalid, expired or already used" },
        { status: 401 }
      );
    }

    const valid = await verifyMessage({
      address,
      message,
      signature: signature as Hex,
    });

    if (!valid) {
      return NextResponse.json(
        { success: false, message: "Invalid wallet signature" },
        { status: 401 }
      );
    }

    // Atomically consume the nonce to prevent replay.
    const { data: consumed, error: consumeError } =
      await supabaseAdmin
        .from("wallet_nonces")
        .update({ used_at: new Date().toISOString() })
        .eq("id", nonceRecord.id)
        .is("used_at", null)
        .select("id")
        .maybeSingle();

    if (consumeError || !consumed) {
      return NextResponse.json(
        { success: false, message: "Nonce already consumed" },
        { status: 409 }
      );
    }

    const token = createSession(address);

    const response = NextResponse.json({
      success: true,
      message: "Wallet authenticated successfully",
      address: address.toLowerCase(),
      chainId: REWARDS_CHAIN_ID,
    });

    response.cookies.set({
      name: REWARDS_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_DURATION,
    });

    return response;
  } catch (error) {
    console.error("REWARDS VERIFY ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}