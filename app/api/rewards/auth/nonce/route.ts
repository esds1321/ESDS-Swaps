import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { getAddress, isAddress } from "viem";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { REWARDS_CHAIN_ID } from "@/lib/rewards/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NONCE_TTL_MS = 5 * 60 * 1000;

function resolveAllowedOrigin(request: NextRequest): string | null {
  const originHeader = request.headers.get("origin")?.trim();
  const fallbackOrigin = request.nextUrl.origin;

  if (!originHeader) {
    return fallbackOrigin;
  }

  if (originHeader === fallbackOrigin) {
    return originHeader;
  }

  const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (allowedOrigins.includes(originHeader)) {
    return originHeader;
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const resolvedOrigin = resolveAllowedOrigin(request);

    if (!resolvedOrigin) {
      return NextResponse.json(
        { success: false, message: "Invalid origin" },
        {
          status: 403,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    let body: { address?: unknown };
    try {
      body = (await request.json()) as { address?: unknown };
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        {
          status: 400,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    if (typeof body.address !== "string" || !isAddress(body.address)) {
      return NextResponse.json(
        { success: false, message: "Invalid wallet address" },
        {
          status: 400,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    const address = getAddress(body.address);
    const normalizedAddress = address.toLowerCase();
    const nonce = randomBytes(16).toString("hex");

    const issuedAt = new Date();
    const expiresAt = new Date(issuedAt.getTime() + NONCE_TTL_MS);

    const domainHost = new URL(resolvedOrigin).host;
    const message = [
      `${domainHost} wants you to sign in with your Ethereum account:`,
      address,
      "",
      "Sign in to ESDS Rewards. This signature does not authorize transactions.",
      "",
      `URI: ${resolvedOrigin}`,
      "Version: 1",
      `Chain ID: ${REWARDS_CHAIN_ID}`,
      `Nonce: ${nonce}`,
      `Issued At: ${issuedAt.toISOString()}`,
      `Expiration Time: ${expiresAt.toISOString()}`,
    ].join("\n");

    const { error } = await supabaseAdmin.from("wallet_nonces").insert({
      wallet_address: normalizedAddress,
      nonce,
      expires_at: expiresAt.toISOString(),
    });

    if (error) {
      console.error("REWARDS NONCE ERROR:", error);
      return NextResponse.json(
        { success: false, message: "Could not create nonce" },
        {
          status: 500,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        address,
        chainId: REWARDS_CHAIN_ID,
        nonce,
        message,
        expiresAt: expiresAt.toISOString(),
      },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("REWARDS NONCE ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}