import type { IntentResult } from "../types";

/* -------------------------------------------------------------------------- */
/* Parse Intent                                */
/* -------------------------------------------------------------------------- */

export function parseIntent(prompt: string): IntentResult {
  const text = prompt.toLowerCase();

  return {
    intent: detectIntent(text),
    symbol: extractSymbol(prompt),
    chain: extractChain(text),
    amount: extractAmount(text),
    address: extractAddress(prompt), // 🌟 Tambahan baru untuk mendeteksi dompet/kontrak
  };
}

/* -------------------------------------------------------------------------- */
/* Intent Detector                              */
/* -------------------------------------------------------------------------- */

function detectIntent(text: string): IntentResult["intent"] {
  // Urutan pengecekan penting: yang lebih spesifik ditaruh di atas
  if (hasKeyword(text, ["swap", "exchange", "trade", "convert"])) return "swap";
  if (hasKeyword(text, ["quote", "estimate", "rate"])) return "quote";
  if (hasKeyword(text, ["balance", "wallet", "address"])) return "wallet";
  if (hasKeyword(text, ["portfolio", "holdings"])) return "portfolio";
  if (hasKeyword(text, ["price", "cost", "value"])) return "price";
  if (hasKeyword(text, ["bridge"])) return "bridge";
  if (hasKeyword(text, ["token", "coin"])) return "token";
  if (hasKeyword(text, ["market", "liquidity"])) return "market";
  if (hasKeyword(text, ["chain", "network"])) return "chains";
  
  return "unknown";
}

/* -------------------------------------------------------------------------- */
/* Extractions                                  */
/* -------------------------------------------------------------------------- */

// 🌟 Perbaikan: Mengabaikan keyword umum agar tidak dianggap simbol token
function extractSymbol(prompt: string): string | undefined {
  const commonKeywords = ["SWAP", "SEND", "TRADE", "PRICE", "BRIDGE", "CHAIN"];
  const match = prompt.match(/\b[A-Z]{2,6}\b/);
  if (match && !commonKeywords.includes(match[0])) {
    return match[0];
  }
  return undefined;
}

function extractChain(text: string): string | undefined {
  const chains = ["ethereum", "base", "bnb", "arbitrum", "polygon", "optimism", "avalanche", "solana"];
  return chains.find((chain) => text.includes(chain));
}

function extractAmount(text: string): string | undefined {
  // Menangkap angka, termasuk yang diikuti spasi sebelum simbol (misal: "100 eth")
  const match = text.match(/\b\d+(\.\d+)?\b/);
  return match?.[0];
}

// 🌟 Baru: Deteksi alamat EVM agar tidak salah deteksi sebagai simbol
function extractAddress(text: string): string | undefined {
  const match = text.match(/0x[a-fA-F0-9]{40}/);
  return match?.[0];
}

/* -------------------------------------------------------------------------- */
/* Helper Method                                */
/* -------------------------------------------------------------------------- */

function hasKeyword(text: string, keywords: string[]) {
  return keywords.some((keyword) => text.includes(keyword));
}