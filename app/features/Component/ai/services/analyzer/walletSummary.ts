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
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface WalletSummary {

  summary: string;

  portfolioValue: number;

  walletScore: number;

  risk: string;

}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function usd(
  value: number
): string {

  return new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }
  ).format(value);

}

/* -------------------------------------------------------------------------- */
/* Wallet Summary                                                             */
/* -------------------------------------------------------------------------- */

export function buildWalletSummary(
  wallet: MoralisWallet,
  analysis: WalletAnalysis,
  risk: WalletRisk,
  score: WalletScore
): WalletSummary {

  const top =

    analysis.topHoldings

      .slice(0, 3)

      .map(
        (token) =>
          `${token.symbol} ${usd(token.usd)}`
      )

      .join("\n") ||

    "-";

  const advice: string[] = [];

  if (
    score.diversification < 40
  ) {
    advice.push(
      "Diversify"
    );
  }

  if (
    score.stablecoinRatio < 10
  ) {
    advice.push(
      "Add stablecoins"
    );
  }

  if (
    score.majorAssetRatio < 40
  ) {
    advice.push(
      "Add BTC/ETH"
    );
  }

  if (
    risk.level === "HIGH"
  ) {
    advice.push(
      "Reduce risk"
    );
  }

  if (
    advice.length === 0
  ) {
    advice.push(
      "Healthy"
    );
  }

  const summary = `
Wallet
${wallet.address}

Value
${usd(wallet.totalUsd)}

Score
${score.score}/100

Risk
${risk.level}

Chains
${wallet.chains.join(", ") || "-"}

Assets
${wallet.tokenCount}

Protocols
${wallet.protocolCount}

Top
${top}

Advice
${advice.join(", ")}
`.trim();
  /* ---------------------------------------------------------------------- */
  /* Debug                                                                  */
  /* ---------------------------------------------------------------------- */

  console.log(
    "================================"
  );

  console.log(
    "[WalletSummary]"
  );

  console.log(
    "Value :",
    wallet.totalUsd
  );

  console.log(
    "Score :",
    score.score
  );

  console.log(
    "Risk :",
    risk.level
  );

  console.log(
    "Chains :",
    wallet.chains.length
  );

  console.log(
    "Assets :",
    wallet.tokenCount
  );

  console.log(
    "Protocols :",
    wallet.protocolCount
  );

  console.log(
    "================================"
  );

  return {

    summary,

    portfolioValue:
      wallet.totalUsd,

    walletScore:
      score.score,

    risk:
      risk.level,

  };

}

export default buildWalletSummary;