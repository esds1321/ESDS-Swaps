import {
  getWalletData,
} from "./moralis.service";

import {
  analyzeWallet,
} from "./analyzer/walletAnalyzer";

export interface WalletAnalysis {
  address: string;

  totalValue: number;

  tokenCount: number;

  protocolCount: number;

  chainCount: number;

  stablecoinValue: number;

  transactions: number;

  score: number;

  risk: "Low" | "Medium" | "High";
}

class WalletService {

  async analyze(
    address: string
  ): Promise<WalletAnalysis> {

    console.log("================================");
    console.log("[WalletService] Analyze");
    console.log("Wallet :", address);

    try {

      const wallet =
        await getWalletData(
          address
        );

      const analysis =
        analyzeWallet(
          wallet
        );

      const risk =
        analysis.risk.level ===
        "LOW"
          ? "Low"
          : analysis.risk.level ===
            "MEDIUM"
          ? "Medium"
          : "High";

      const result: WalletAnalysis =
        {

          address:
            wallet.address,

          totalValue:
            analysis.totalUsd,

          tokenCount:
            analysis.totalTokens,

          protocolCount:
            analysis.totalProtocols,

          chainCount:
            analysis.chains.length,

          stablecoinValue:
            analysis.stablecoinUsd,

          /**
           * Moralis free plan
           * belum menyediakan
           * total transaction count
           * dari endpoint portfolio.
           */
          transactions: 0,

          score:
            analysis.score.score,

          risk,

        };

      console.log(
        "[WalletService] Result"
      );

      console.dir(
        result,
        {
          depth: null,
        }
      );

      console.log("================================");

      return result;

    } catch (error) {

      console.error("================================");
      console.error("[WalletService] ERROR");
      console.error(error);
      console.error("================================");

      return {

        address,

        totalValue: 0,

        tokenCount: 0,

        protocolCount: 0,

        chainCount: 0,

        stablecoinValue: 0,

        transactions: 0,

        score: 0,

        risk: "High",

      };

    }

  }

}

export default new WalletService();