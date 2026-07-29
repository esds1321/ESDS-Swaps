import { BaseAgent } from "./BaseAgent";

import type {
  AgentResult,
} from "../services/agentRouter";

import {
  getChains,
  getPrices,
  getBalances, // 🌟 Impor fungsi saldo baru Anda
} from "../services/delora/executor";

import type {
  ChainsResponse,
  PricesResponse,
  BalancesResponse,
} from "../services/delora/types";

/* -------------------------------------------------------------------------- */
/* Portfolio Agent                              */
/* -------------------------------------------------------------------------- */

export class PortfolioAgent
  implements BaseAgent
{
  async execute(
    prompt: string
  ): Promise<AgentResult> {
    try {
      // 1. Deteksi Alamat EVM dari pesan (Regex toleran terhadap spasi ketikan)
      const addressRegex = /0x[a-fA-F0-9]{40}/;
      const match = prompt.match(addressRegex);
      const walletAddress = match ? match[0] : null;

      let chains: any = [];
      let prices: any = [];
      let balances: any = null;

      // 2. Fetch data chains dan prices secara paralel (sebagai basis data pendukung)
      try {
        const [chainsRes, pricesRes] = await Promise.all([
          getChains(),
          getPrices(),
        ]);

        const typedChains = chainsRes as ChainsResponse;
        const typedPrices = pricesRes as PricesResponse;

        chains = typedChains?.chains || typedChains || [];
        prices = typedPrices?.prices || typedPrices || [];

        // Proteksi payload: Batasi data harga mentah maksimal 20 item teratas saja
        // agar tidak terjadi pembengkakan memori context pada LLM
        if (Array.isArray(prices)) {
          prices = prices.slice(0, 20);
        }
      } catch (e) {
        console.warn("[PortfolioAgent] Gagal memuat data dasar pendukung:", e);
      }

      // 3. Panggil API getBalances jika alamat dompet pengguna terdeteksi!
      if (walletAddress) {
        console.log(`[PortfolioAgent] Mendeteksi dompet: ${walletAddress}. Mengambil portofolio saldo...`);
        try {
          const balancesRes = (await getBalances(walletAddress)) as BalancesResponse;
          balances = balancesRes?.balances || balancesRes || [];
        } catch (balancesError) {
          console.warn("[PortfolioAgent] Gagal menarik data saldo dompet:", balancesError);
        }
      }

      return {
        context: {
          agent: "portfolio",
          prompt,
          walletAddress,
          balances, // 🌟 Saldo dompet riil multichain pengguna
          chains,
          prices,   // Basis harga global pendukung (terpangkas agar hemat token)
        },
      };
    } catch (error) {
      console.error(
        "[PortfolioAgent] Gagal mengeksekusi portfolio agent:",
        error
      );

      return {
        context: {
          agent: "portfolio",
          prompt,
          walletAddress: null,
          balances: null,
          chains: [],
          prices: [],
          error:
            error instanceof Error
              ? error.message
              : "Failed to load portfolio data.",
        },
      };
    }
  }
}