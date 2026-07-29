import {
  getWalletData,
} from "../services/moralis.service";

import {
  analyzeWallet,
} from "../services/analyzer/walletAnalyzer";

import {
  buildWalletInsights,
} from "../services/analyzer/walletInsights";

import {
  analyzeWalletActivity,
} from "../services/analyzer/walletActivity";

import {
  generateWalletRecommendations,
} from "../services/analyzer/walletRecommendations";

import type {
  AgentResult,
} from "../services/agentRouter";

/* -------------------------------------------------------------------------- */
/* Wallet Agent                                                               */
/* -------------------------------------------------------------------------- */

export class WalletAgent {

  async execute(
    prompt: string
  ): Promise<AgentResult> {

    console.log(
      "================================"
    );

    console.log(
      "[WalletAgent]"
    );

    console.log(
      "Prompt :",
      prompt
    );

    const address =
      prompt.match(
        /0x[a-fA-F0-9]{40}/
      )?.[0];

    if (!address) {

      console.log(
        "Wallet address not found."
      );

      console.log(
        "================================"
      );

      return {

        text:
          "Please provide a valid EVM wallet address.",

        context: {

          agent:
            "wallet",

        },

      };

    }

    console.log(
      "Wallet :",
      address
    );

    try {

      /* ------------------------------------------------------------------ */
      /* Wallet                                                             */
      /* ------------------------------------------------------------------ */

      const wallet =
        await getWalletData(
          address
        );

      console.log(
        "[Wallet] Loaded"
      );

      console.table({

        Value:
          wallet.totalUsd,

        Tokens:
          wallet.tokenCount,

        Protocols:
          wallet.protocolCount,

        Chains:
          wallet.chains.length,

      });

      /* ------------------------------------------------------------------ */
      /* Analyzer                                                           */
      /* ------------------------------------------------------------------ */

      const analysis =
        analyzeWallet(
          wallet
        );

      const insights =
        buildWalletInsights(
          wallet,
          analysis,
          analysis.risk,
          analysis.score
        );

      const activity =
        analyzeWalletActivity(
          wallet,
          analysis
        );

      const recommendations =
        generateWalletRecommendations(
          wallet,
          analysis,
          analysis.risk,
          analysis.score
        );
      /* ------------------------------------------------------------------ */
      /* Compact Context                                                    */
      /* ------------------------------------------------------------------ */

      const context = {

        agent: "wallet",

        address,

        summary:
          analysis.summary,

        portfolio: {

          totalUsd:
            wallet.totalUsd,

          score:
            analysis.score.score,

          risk:
            analysis.risk.level,

          assets:
            wallet.tokenCount,

          protocols:
            wallet.protocolCount,

          chains:
            wallet.chains,

        },

        native: {

          symbol:
            (wallet as any).nativeSymbol ?? "",

          balance:
            (wallet as any).nativeBalance ?? 0,

          usd:
            (wallet as any).nativeUsd ?? 0,

        },

        topHoldings:
          analysis.topHoldings,

        tokens:
          wallet.tokens
            .slice(0, 30)
            .map(token => ({

              chain:
                token.chain,

              symbol:
                token.symbol,

              name:
                token.name,

              amount:
                token.amount,

              usd:
                token.usd_value,

            })),

        protocols:
          wallet.protocols.map(
            protocol => ({

              chain:
                protocol.chain,

              name:
                protocol.name,

              usd:
                protocol.usd_value,

            })
          ),

        insights:
          insights.insights,

        activity: {

          level:
            activity.activityLevel,

          investor:
            activity.investorType,

          chains:
            activity.chainActivity,

          protocols:
            activity.protocolActivity,

          observations:
            activity.observations,

        },

        recommendations,

        generatedAt:
          new Date().toISOString(),

      };

      console.log(
        "[WalletAgent] Success"
      );

      console.dir(
        context,
        {
          depth: null,
        }
      );

      console.log(
        "================================"
      );
      return {

        text: "",

        context,

      };

    } catch (error) {

      console.error(
        "================================"
      );

      console.error(
        "[WalletAgent] ERROR"
      );

      console.error(
        error
      );

      console.error(
        "================================"
      );

      return {

        text:
          error instanceof Error
            ? error.message
            : "Failed to analyze wallet.",

        context: {

          agent: "wallet",

          address,

          error:
            error instanceof Error
              ? error.message
              : "Unknown error",

          generatedAt:
            new Date().toISOString(),

        },

      };

    }

  }

}

export default WalletAgent;
