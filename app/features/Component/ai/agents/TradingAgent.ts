import { BaseAgent } from "./BaseAgent";

import type {
  AgentResult,
} from "../services/agentRouter";

import {
  getPrices,
  getQuote,
} from "../services/delora/executor";

import type {
  PricesResponse,
  QuoteResponse,
} from "../services/delora/types";

/* -------------------------------------------------------------------------- */
/* Trading Agent                                                             */
/* -------------------------------------------------------------------------- */

export class TradingAgent
  implements BaseAgent
{
  async execute(
    prompt: string
  ): Promise<AgentResult> {
    try {
      // 1. Ambil harga pasar terkini sebagai fallback context
      let prices: any = [];
      try {
        const pricesResponse = (await getPrices()) as PricesResponse;
        prices = pricesResponse?.prices || pricesResponse || [];
      } catch (e) {
        console.warn("[TradingAgent] Gagal mengambil harga pasar:", e);
      }

      // 2. REGEX PARSING INTENSI SWAP: Ekstrak informasi trading/swap dari prompt
      // Mencari pola seperti: "swap 100 usdt to eth" atau "trade 0.5 bnb for usdc"
      const swapRegex = /(?:swap|trade|convert)\s+([0-9.]+)\s+([a-zA-Z0-9]+)\s+(?:to|for|into)\s+([a-zA-Z0-9]+)/i;
      const match = prompt.match(swapRegex);

      let quote: QuoteResponse | null = null;
      let tradeDetails = null;

      if (match) {
        const amount = match[1];
        const fromToken = match[2].toUpperCase();
        const toToken = match[3].toUpperCase();

        tradeDetails = {
          amount,
          fromToken,
          toToken,
        };

        console.log(`[TradingAgent] Mendeteksi intensi swap: ${amount} ${fromToken} -> ${toToken}`);

        // 3. Panggil API getQuote jika parameter swap terdeteksi lengkap
        try {
          // Default chainId diatur ke 1 (Ethereum Mainnet) atau silakan sesuaikan dengan chain default sistem Anda
          quote = await getQuote({
            fromChainId: 1, 
            toChainId: 1,
            fromToken,
            toToken,
            amount: amount, 
            fromAddress: "0x0000000000000000000000000000000000000000", // dummy/user address
            toAddress: "0x0000000000000000000000000000000000000000",   // dummy/user address
          }) as QuoteResponse;
        } catch (quoteError) {
          console.warn("[TradingAgent] Gagal generate quote otomatis:", quoteError);
        }
      }

      return {
        context: {
          agent: "trading",
          prompt,
          prices,
          tradeDetails, // Parameter swap yang diekstrak dari teks ketikan user
          quote,        // Hasil simulasi rute/estimasi swap riil dari Delora
        },
      };
    } catch (error) {
      console.error(
        "[TradingAgent] Gagal mengeksekusi trading agent:",
        error
      );

      return {
        context: {
          agent: "trading",
          prompt,
          prices: [],
          tradeDetails: null,
          quote: null,
          error:
            error instanceof Error
              ? error.message
              : "Failed to fetch market prices or construct swap route.",
        },
      };
    }
  }
}