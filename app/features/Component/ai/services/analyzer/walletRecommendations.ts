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

export interface WalletRecommendation {
  priority:
    | "LOW"
    | "MEDIUM"
    | "HIGH";

  category:
    | "Diversification"
    | "Risk"
    | "Stablecoin"
    | "DeFi"
    | "Security"
    | "Growth";

  title: string;

  description: string;
}

/* -------------------------------------------------------------------------- */
/* Wallet Recommendations                                                     */
/* -------------------------------------------------------------------------- */

export function generateWalletRecommendations(
  wallet: MoralisWallet,
  analysis: WalletAnalysis,
  risk: WalletRisk,
  score: WalletScore
): WalletRecommendation[] {

  const recommendations: WalletRecommendation[] = [];

  /* ---------------------------------------------------------------------- */
  /* Empty Wallet                                                           */
  /* ---------------------------------------------------------------------- */

  if (
    wallet.totalUsd <= 0 ||
    wallet.tokens.length === 0
  ) {
    return [
      {
        priority: "HIGH",
        category: "Growth",
        title: "Fund Wallet",
        description:
          "Deposit assets before building a portfolio.",
      },
    ];
  }

  /* ---------------------------------------------------------------------- */
  /* Concentration                                                          */
  /* ---------------------------------------------------------------------- */

  if (
    analysis.largestHolding &&
    analysis.largestHolding.percent >= 70
  ) {
    recommendations.push({
      priority: "HIGH",
      category: "Diversification",
      title: "Reduce Concentration",
      description:
        `Lower exposure to ${analysis.largestHolding.symbol}.`,
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Stablecoins                                                            */
  /* ---------------------------------------------------------------------- */

  if (
    score.stablecoinRatio < 10
  ) {
    recommendations.push({
      priority: "MEDIUM",
      category: "Stablecoin",
      title: "Add Stablecoins",
      description:
        "Keep 10–20% in stable assets.",
    });
  }
  else if (
    score.stablecoinRatio > 80
  ) {
    recommendations.push({
      priority: "LOW",
      category: "Growth",
      title: "Reduce Stablecoins",
      description:
        "Increase exposure to growth assets.",
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Major Assets                                                           */
  /* ---------------------------------------------------------------------- */

  if (
    score.majorAssetRatio < 40
  ) {
    recommendations.push({
      priority: "MEDIUM",
      category: "Growth",
      title: "Increase BTC / ETH",
      description:
        "Hold more established assets.",
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Diversification                                                        */
  /* ---------------------------------------------------------------------- */

  if (
    score.diversification < 40
  ) {
    recommendations.push({
      priority: "HIGH",
      category: "Diversification",
      title: "Diversify Portfolio",
      description:
        "Spread holdings across quality assets.",
    });
  }
    /* ---------------------------------------------------------------------- */
  /* Multi Chain                                                            */
  /* ---------------------------------------------------------------------- */

  if (analysis.chains.length <= 1) {
    recommendations.push({
      priority: "LOW",
      category: "Growth",
      title: "Explore More Chains",
      description:
        "Diversify across multiple blockchain ecosystems.",
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Risk                                                                   */
  /* ---------------------------------------------------------------------- */

  switch (risk.level) {

    case "HIGH":
      recommendations.push({
        priority: "HIGH",
        category: "Risk",
        title: "Reduce Portfolio Risk",
        description:
          "Lower concentration and rebalance allocations.",
      });
      break;

    case "MEDIUM":
      recommendations.push({
        priority: "MEDIUM",
        category: "Risk",
        title: "Monitor Portfolio",
        description:
          "Review allocations regularly.",
      });
      break;

  }

  /* ---------------------------------------------------------------------- */
  /* Security                                                               */
  /* ---------------------------------------------------------------------- */

  if (wallet.totalUsd >= 100_000) {
    recommendations.push({
      priority: "HIGH",
      category: "Security",
      title: "Improve Security",
      description:
        "Use a hardware wallet and secure backups.",
    });
  }

  if (wallet.protocols.length >= 8) {
    recommendations.push({
      priority: "LOW",
      category: "Security",
      title: "Review Token Approvals",
      description:
        "Remove unused smart contract approvals.",
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Healthy Portfolio                                                      */
  /* ---------------------------------------------------------------------- */

  if (!recommendations.length) {
    recommendations.push({
      priority: "LOW",
      category: "Growth",
      title: "Portfolio Healthy",
      description:
        "Maintain your current allocation and rebalance periodically.",
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Sort + Limit                                                           */
  /* ---------------------------------------------------------------------- */

  const priority = {
    HIGH: 3,
    MEDIUM: 2,
    LOW: 1,
  };

  const result = recommendations
    .sort(
      (a, b) =>
        priority[b.priority] -
        priority[a.priority]
    )
    .slice(0, 5);

  console.log("================================");
  console.log("[WalletRecommendations]");
  console.table(
    result.map((item) => ({
      Priority: item.priority,
      Category: item.category,
      Title: item.title,
    }))
  );
  console.log("================================");

  return result;
}

export default generateWalletRecommendations;