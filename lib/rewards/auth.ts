import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

export const REWARDS_CHAIN_ID = 8453;
export const REWARDS_COOKIE_NAME = "esds_rewards_session";
export const SESSION_DURATION = 7 * 24 * 60 * 60;

const EVM_ADDRESS_REGEX = /^0x[a-f0-9]{40}$/;

export interface SessionPayload {
  address: string;
  chainId: number;
  issuedAt: number;
  expiresAt: number;
}

function getSecret(): string {
  const secret = process.env.REWARDS_AUTH_SECRET?.trim();

  if (!secret || secret.length < 32) {
    throw new Error("Invalid REWARDS_AUTH_SECRET");
  }

  return secret;
}

function sign(value: string): string {
  return createHmac("sha256", getSecret())
    .update(value)
    .digest("base64url");
}

export function getRewardsCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_DURATION,
    secure: process.env.NODE_ENV === "production",
  };
}

export function createSession(address: string): string {
  const normalizedAddress = address.trim().toLowerCase();

  if (!EVM_ADDRESS_REGEX.test(normalizedAddress)) {
    throw new Error("Invalid wallet address");
  }

  const now = Math.floor(Date.now() / 1000);

  const payload: SessionPayload = {
    address: normalizedAddress,
    chainId: REWARDS_CHAIN_ID,
    issuedAt: now,
    expiresAt: now + SESSION_DURATION,
  };

  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(encoded);

  return `${encoded}.${signature}`;
}

export function verifySession(token: string): SessionPayload | null {
  try {
    if (!token || typeof token !== "string") {
      return null;
    }

    const parts = token.split(".");
    if (parts.length !== 2) {
      return null;
    }

    const [encoded, signature] = parts;
    if (!encoded || !signature) {
      return null;
    }

    const expected = sign(encoded);
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);

    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
      return null;
    }

    const rawPayload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as Partial<SessionPayload>;

    const normalizedAddress =
      typeof rawPayload.address === "string"
        ? rawPayload.address.trim().toLowerCase()
        : "";

    const now = Math.floor(Date.now() / 1000);

    if (
      !EVM_ADDRESS_REGEX.test(normalizedAddress) ||
      rawPayload.chainId !== REWARDS_CHAIN_ID ||
      typeof rawPayload.issuedAt !== "number" ||
      typeof rawPayload.expiresAt !== "number" ||
      !Number.isInteger(rawPayload.expiresAt) ||
      rawPayload.expiresAt <= now
    ) {
      return null;
    }

    return {
      address: normalizedAddress,
      chainId: rawPayload.chainId,
      issuedAt: rawPayload.issuedAt,
      expiresAt: rawPayload.expiresAt,
    };
  } catch {
    return null;
  }
}