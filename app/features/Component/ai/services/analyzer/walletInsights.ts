import type {
  MoralisWallet,
} from "../moralis.service";

import type {
  WalletAnalysis,
} from "./walletAnalyzer";

import type {
  WalletRisk,
} from "./walletRisk";

import type {
  WalletScore,
} from "./walletScore";

/* -------------------------------------------------------------------------- */

export interface WalletInsights {
  insights: string[];
}

/* -------------------------------------------------------------------------- */

const MAJORS = new Set([
  "BTC",
  "WBTC",
  "ETH",
  "WETH",
  "BNB",
  "SOL",
]);

/* -------------------------------------------------------------------------- */

export function buildWalletInsights(
  wallet: MoralisWallet,
  analysis: WalletAnalysis,
  risk: WalletRisk,
  score: WalletScore
): WalletInsights {

  const insights: string[] = [];

  /* ---------------------------------------------------------------------- */
  /* Portfolio                                                              */
  /* ---------------------------------------------------------------------- */

  if (wallet.totalUsd <= 0) {

    insights.push(
      "No assets"
    );

  } else if (
    wallet.totalUsd >= 1_000_000
  ) {

    insights.push(
      "Whale portfolio"
    );

  } else if (
    wallet.totalUsd >= 100_000
  ) {

    insights.push(
      "Large portfolio"
    );

  } else if (
    wallet.totalUsd >= 10_000
  ) {

    insights.push(
      "Medium portfolio"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Largest Holding                                                        */
  /* ---------------------------------------------------------------------- */

  if (
    analysis.largestHolding &&
    analysis.largestHolding.percent >= 50
  ) {

    insights.push(
      `${analysis.largestHolding.symbol} ${analysis.largestHolding.percent.toFixed(0)}%`
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Stablecoin                                                             */
  /* ---------------------------------------------------------------------- */

  if (
    score.stablecoinRatio >= 60
  ) {

    insights.push(
      `Stable ${score.stablecoinRatio.toFixed(0)}%`
    );

  } else if (
    score.stablecoinRatio <= 10
  ) {

    insights.push(
      "Low stablecoin"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Major Assets                                                           */
  /* ---------------------------------------------------------------------- */

  const majors = [

    ...new Set(

      wallet.tokens

        .filter(token =>
          MAJORS.has(
            token.symbol.toUpperCase()
          )
        )

        .map(token =>
          token.symbol
        )

    ),

  ];

  if (majors.length) {

    insights.push(
      `Core ${majors.join(", ")}`
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Multi Chain                                                            */
  /* ---------------------------------------------------------------------- */

  if (
    analysis.chains.length > 1
  ) {

    insights.push(
      `${analysis.chains.length} chains`
    );

  } else if (
    analysis.chains.length === 1
  ) {

    insights.push(
      analysis.chains[0]
    );

  }
    /* ---------------------------------------------------------------------- */
  /* DeFi                                                                   */
  /* ---------------------------------------------------------------------- */

  if (
    wallet.protocols.length >= 10
  ) {

    insights.push(
      "Heavy DeFi user"
    );

  } else if (
    wallet.protocols.length > 0
  ) {

    insights.push(
      `${wallet.protocols.length} DeFi protocols`
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Diversification                                                        */
  /* ---------------------------------------------------------------------- */

  if (
    score.diversification >= 80
  ) {

    insights.push(
      "Well diversified"
    );

  } else if (
    score.diversification < 40
  ) {

    insights.push(
      "Poor diversification"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Risk                                                                   */
  /* ---------------------------------------------------------------------- */

  if (
    risk.level !== "LOW"
  ) {

    insights.push(
      `${risk.level} risk`
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Top Holdings                                                           */
  /* ---------------------------------------------------------------------- */

  if (
    analysis.topHoldings.length > 1
  ) {

    insights.push(
      `Top: ${analysis.topHoldings
        .slice(0, 3)
        .map(asset => asset.symbol)
        .join(", ")}`
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Limit                                                                  */
  /* ---------------------------------------------------------------------- */

  const result = [
    ...new Set(
      insights.filter(Boolean)
    ),
  ].slice(0, 6);

  if (!result.length) {

    result.push(
      "Portfolio looks healthy"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Debug                                                                  */
  /* ---------------------------------------------------------------------- */

  console.log(
    "================================"
  );

  console.log(
    "[WalletInsights]"
  );

  console.table(
    result.map(
      insight => ({
        Insight: insight,
      })
    )
  );

  console.log(
    "================================"
  );

  return {

    insights: result,

  };

}

export default buildWalletInsights;