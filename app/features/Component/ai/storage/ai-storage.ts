"use client";

export interface AIUsage {
  wallet: string;
  messages: number;
  paidUntil?: number;
}

function storageKey(wallet: string) {
  return `esds-ai-${wallet.toLowerCase()}`;
}

export function getAIUsage(
  wallet: string,
): AIUsage {
  if (typeof window === "undefined") {
    return {
      wallet,
      messages: 0,
    };
  }

  const raw = localStorage.getItem(
    storageKey(wallet),
  );

  if (!raw) {
    return {
      wallet,
      messages: 0,
    };
  }

  try {
    return JSON.parse(raw);
  } catch {
    return {
      wallet,
      messages: 0,
    };
  }
}

export function saveAIUsage(
  usage: AIUsage,
) {
  localStorage.setItem(
    storageKey(usage.wallet),
    JSON.stringify(usage),
  );
}

export function clearAIUsage(
  wallet: string,
) {
  localStorage.removeItem(
    storageKey(wallet),
  );
}