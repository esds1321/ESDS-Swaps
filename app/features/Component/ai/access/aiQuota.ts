"use client";

import {
  getAIUsage,
  saveAIUsage,
} from "../storage/ai-storage";

export const FREE_MESSAGES = 100;

export function getRemainingMessages(
  wallet: string,
) {
  const usage = getAIUsage(wallet);

  return Math.max(
    FREE_MESSAGES - usage.messages,
    0,
  );
}

export function consumeMessage(
  wallet: string,
) {
  const usage = getAIUsage(wallet);

  usage.messages += 1;

  saveAIUsage(usage);

  return usage.messages;
}

export function resetQuota(
  wallet: string,
) {
  const usage = getAIUsage(wallet);

  usage.messages = 0;

  saveAIUsage(usage);
}

export function hasQuota(
  wallet: string,
) {
  return (
    getRemainingMessages(wallet) > 0
  );
}