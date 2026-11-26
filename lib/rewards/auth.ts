import "server-only";

import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";

export const REWARDS_CHAIN_ID = 8453;
export const REWARDS_COOKIE_NAME = "esds_rewards_session";
export const SESSION_DURATION = 7 * 24 * 60 * 60;

interface SessionPayload {
  address: string;
  chainId: number;
  issuedAt: number;
  expiresAt: number;
}

function getSecret() {
  const secret = process.env.REWARDS_AUTH_SECRET;

  if (!secret || secret.length < 64) {
    throw new Error("Invalid REWARDS_AUTH_SECRET");
  }

  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getSecret())
    .update(value)
    .digest("base64url");
}

export function createSession(address: string) {
  const now = Math.floor(Date.now() / 1000);

  const payload: SessionPayload = {
    address: address.toLowerCase(),
    chainId: REWARDS_CHAIN_ID,
    issuedAt: now,
    expiresAt: now + SESSION_DURATION,
  };

  const encoded = Buffer
    .from(JSON.stringify(payload))
    .toString("base64url");

  const signature = sign(encoded);

  return `${encoded}.${signature}`;
}

export function verifySession(token: string): SessionPayload | null {
  try {
    const [encoded, signature] = token.split(".");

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

    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;

    const now = Math.floor(Date.now() / 1000);

    if (
      !payload.address ||
      payload.chainId !== REWARDS_CHAIN_ID ||
      !Number.isInteger(payload.expiresAt) ||
      payload.expiresAt <= now
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}