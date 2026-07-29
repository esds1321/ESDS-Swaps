"use client";

import {
  hasQuota,
} from "./aiQuota";

import {
  walletConnected,
} from "./walletGuard";

export function canUseAI(
  address?: string,
) {
  if (!address || !walletConnected(address)) {
    return {
      allowed: false,
      reason: "wallet",
    };
  }

  if (!hasQuota(address)) {
    return {
      allowed: false,
      reason: "payment",
    };
  }

  return {
    allowed: true,
    reason: null,
  };
}