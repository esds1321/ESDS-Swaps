import { BaseAgent } from "./BaseAgent";

import type {
  AgentResult,
} from "../services/agentRouter";

import {
  getPrices,
} from "../services/delora/executor";

import type {
  PricesResponse,
} from "../services/delora/types";

/* -------------------------------------------------------------------------- */
/* Market Agent                                 */
/* -------------------------------------------------------------------------- */

export class MarketAgent
  implements BaseAgent
{
  async execute(
    prompt: string
  ): Promise<AgentResult> {
    try {
      let prices: any = [];
      let targetToken: string | null = null;

      // 1. Ambil seluruh data harga dari API Delora
      try {
        const pricesResponse = (await getPrices()) as PricesResponse;
        prices = pricesResponse?.prices || pricesResponse || [];
      } catch (e) {
        console.warn("[MarketAgent] Gagal mengambil harga pasar:", e);
      }

      // 2. DETEKSI INTENSI KOIN SPESIFIK
      // Mencari pola simbol koin (misal: "harga BTC", "price of ETH", "market SOL")
      const symbolRegex = /(?:harga|price\s+of|market|rate|koin|token)\s+([a-zA-Z0-9]{2,10})/i;
      const match = prompt.match(symbolRegex);

      if (match) {
        targetToken = match[1].toUpperCase();
        console.log(`[MarketAgent] Mencari harga spesifik untuk koin: ${targetToken}`);
        
        // Filter array prices hanya untuk koin yang dicari user
        if (Array.isArray(prices)) {
          prices = prices.filter((p: any) => 
            p.symbol?.toUpperCase() === targetToken || 
            p.name?.toUpperCase() === targetToken
          );
        }
      } else {
        // Jika user bertanya market secara umum, batasi maksimal 25 token teratas 
        // untuk menghemat payload context Groq/LLM Anda agar tidak error 400
        if (Array.isArray(prices)) {
          prices = prices.slice(0, 25);
        }
      }

      return {
        context: {
          agent: "market",
          prompt,
          targetToken, // Token spesifik yang dideteksi (jika ada)
          prices,      // Data harga yang sudah disaring/dipotong
        },
      };
    } catch (error) {
      console.error(
        "[MarketAgent] Gagal mengeksekusi market agent:",
        error
      );

      return {
        context: {
          agent: "market",
          prompt,
          targetToken: null,
          prices: [],
          error:
            error instanceof Error
              ? error.message
              : "Failed to load market data.",
        },
      };
    }
  }
}