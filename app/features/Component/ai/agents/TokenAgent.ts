import { BaseAgent } from "./BaseAgent";

import type {
  AgentResult,
} from "../services/agentRouter";

import {
  getTokens,
  getToken,
} from "../services/delora/executor";

import type {
  TokensResponse,
  Token,
} from "../services/delora/types";

/* -------------------------------------------------------------------------- */
/* Token Agent                                                                */
/* -------------------------------------------------------------------------- */

export class TokenAgent
  implements BaseAgent
{
  async execute(
    prompt: string
  ): Promise<AgentResult> {
    try {
      let tokens: any = [];
      let singleToken: Token | null = null;
      let detectedChainId: number | undefined = undefined;

      // 1. DETEKSI CHAIN ID dari prompt
      // Mencari pola angka chain ID (misal: chain 1, chain 137, chain 56, chainId: 42161)
      const chainRegex = /(?:chain\s*id|chain|network)\s*:?\s*([0-9]+)/i;
      const chainMatch = prompt.match(chainRegex);
      if (chainMatch) {
        detectedChainId = parseInt(chainMatch[1], 10);
      } else {
        // Pemetaan kata kunci chain populer secara otomatis ke Chain ID
        const lowerPrompt = prompt.toLowerCase();
        if (lowerPrompt.includes("ethereum") || lowerPrompt.includes("eth")) {
          detectedChainId = 1;
        } else if (lowerPrompt.includes("optimism") || lowerPrompt.includes("op")) {
          detectedChainId = 10;
        } else if (lowerPrompt.includes("bsc") || lowerPrompt.includes("binance")) {
          detectedChainId = 56;
        } else if (lowerPrompt.includes("polygon") || lowerPrompt.includes("matic")) {
          detectedChainId = 137;
        } else if (lowerPrompt.includes("arbitrum") || lowerPrompt.includes("arb")) {
          detectedChainId = 42161;
        } else if (lowerPrompt.includes("base")) {
          detectedChainId = 8453;
        }
      }

      // 2. DETEKSI ALAMAT SMART CONTRACT ATAU SYMBOL TOKEN
      // Deteksi alamat smart contract (0x...)
      const addressRegex = /0x[a-fA-F0-9]{40}/;
      const addressMatch = prompt.match(addressRegex);
      const tokenAddress = addressMatch ? addressMatch[0] : null;

      // Deteksi nama symbol token (misal: "info USDT", "detail ARB", "cari koin OP")
      const symbolRegex = /(?:token|symbol|coin|koin)\s+([a-zA-Z0-9]{2,10})/i;
      const symbolMatch = prompt.match(symbolRegex);
      const tokenSymbol = symbolMatch ? symbolMatch[1].toUpperCase() : null;

      // 3. AMBIL DATA DARI API DELORA SEPERTI INTENSI PENGGUNA
      if (tokenAddress || tokenSymbol) {
        // Skenario A: Cari informasi spesifik satu token saja (Sangat hemat token payload!)
        console.log(`[TokenAgent] Mencari informasi token spesifik: Address=${tokenAddress}, Symbol=${tokenSymbol}`);
        try {
          singleToken = await getToken({
            chainId: detectedChainId || 1, // fallback ke Ethereum jika chain tidak terdeteksi
            address: tokenAddress || undefined as any,
            symbol: tokenSymbol || undefined,
          }) as Token;
        } catch (singleTokenError) {
          console.warn("[TokenAgent] Gagal mengambil single token info:", singleTokenError);
        }
      }

      // Skenario B: Ambil list token (dibatasi per chain jika chainId terdeteksi agar tidak kepenuhan payload)
      if (!singleToken) {
        console.log(`[TokenAgent] Mengambil list token untuk chainId: ${detectedChainId || 'All'}`);
        try {
          const tokensResponse = (await getTokens(detectedChainId)) as TokensResponse;
          tokens = tokensResponse?.tokens || tokensResponse || [];
          
          // Jika tidak ada chainId terdeteksi, batasi maksimal 15 token saja yang dikirim ke LLM
          // Ini mencegah error "reduce the length of messages" (LLM Provider 400) karena muatan terlalu besar!
          if (!detectedChainId && Array.isArray(tokens)) {
            tokens = tokens.slice(0, 15);
          }
        } catch (tokensError) {
          console.warn("[TokenAgent] Gagal mengambil list token:", tokensError);
        }
      }

      return {
        context: {
          agent: "token",
          prompt,
          detectedChainId,
          singleToken, // Mengirimkan info koin tunggal jika dicari spesifik
          tokens,      // Mengirimkan daftar token tersaring (maksimal 15 jika tanpa chainId)
        },
      };
    } catch (error) {
      console.error(
        "[TokenAgent] Gagal mengeksekusi analisis token:",
        error
      );

      return {
        context: {
          agent: "token",
          prompt,
          detectedChainId: undefined,
          singleToken: null,
          tokens: [],
          error:
            error instanceof Error
              ? error.message
              : "Failed to fetch token information.",
        },
      };
    }
  }
}