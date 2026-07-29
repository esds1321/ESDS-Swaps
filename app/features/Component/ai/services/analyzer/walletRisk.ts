import type {
  MoralisWallet,
} from "../moralis.service";

export type WalletRiskLevel =
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export interface WalletRisk {

  level: WalletRiskLevel;

  score: number;

  reasons: string[];

}

/* -------------------------------------------------------------------------- */

const STABLES = new Set([
  "USDT",
  "USDC",
  "DAI",
  "USDE",
  "FDUSD",
  "USDS",
]);

const MAJORS = new Set([
  "BTC",
  "WBTC",
  "ETH",
  "WETH",
  "BNB",
  "SOL",
]);

const MEMES = new Set([
  "DOGE",
  "SHIB",
  "PEPE",
  "BONK",
  "FLOKI",
  "BRETT",
]);

/* -------------------------------------------------------------------------- */

function ratio(
  wallet: MoralisWallet,
  symbols: Set<string>
): number {

  return wallet.tokens

    .filter(token =>
      symbols.has(
        token.symbol.toUpperCase()
      )
    )

    .reduce(
      (sum, token) =>
        sum + token.usd_value,
      0
    ) / wallet.totalUsd;

}

/* -------------------------------------------------------------------------- */

export function analyzeWalletRisk(
  wallet: MoralisWallet
): WalletRisk {

  if (
    wallet.totalUsd <= 0
  ) {

    return {

      level: "HIGH",

      score: 0,

      reasons: [
        "No assets",
      ],

    };

  }

  let score = 100;

  const reasons: string[] = [];

  /* ---------------------------------------------------------------------- */
  /* Largest Holding                                                        */
  /* ---------------------------------------------------------------------- */

  const largest =
    [...wallet.tokens]

      .sort(
        (a, b) =>
          b.usd_value -
          a.usd_value
      )[0];

  if (largest) {

    const percent =
      largest.usd_value /
      wallet.totalUsd;

    if (percent >= 0.80) {

      score -= 35;

      reasons.push(
        "High concentration"
      );

    } else if (
      percent >= 0.60
    ) {

      score -= 20;

      reasons.push(
        "Medium concentration"
      );

    }

  }

  /* ---------------------------------------------------------------------- */
  /* Stablecoins                                                            */
  /* ---------------------------------------------------------------------- */

  const stable =
    ratio(
      wallet,
      STABLES
    );

  if (stable < 0.05) {

    score -= 10;

    reasons.push(
      "Low stablecoins"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Major Assets                                                           */
  /* ---------------------------------------------------------------------- */

  const major =
    ratio(
      wallet,
      MAJORS
    );

  if (major < 0.20) {

    score -= 10;

    reasons.push(
      "Low BTC/ETH"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Meme Coins                                                             */
  /* ---------------------------------------------------------------------- */

  const meme =
    ratio(
      wallet,
      MEMES
    );

  if (meme >= 0.50) {

    score -= 25;

    reasons.push(
      "High meme exposure"
    );

  } else if (
    meme >= 0.25
  ) {

    score -= 10;

    reasons.push(
      "Medium meme exposure"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Diversification                                                        */
  /* ---------------------------------------------------------------------- */

  if (
    wallet.tokenCount <= 3
  ) {

    score -= 10;

    reasons.push(
      "Low diversification"
    );

  }
    score = Math.max(0, Math.min(100, score));

  /* ---------------------------------------------------------------------- */
  /* Risk Level                                                             */
  /* ---------------------------------------------------------------------- */

  const level: WalletRiskLevel =
    score < 40
      ? "HIGH"
      : score < 70
      ? "MEDIUM"
      : "LOW";

  /* ---------------------------------------------------------------------- */
  /* Clean Reasons                                                          */
  /* ---------------------------------------------------------------------- */

  const finalReasons = [...new Set(reasons)].slice(0, 5);

  if (!finalReasons.length) {
    finalReasons.push(
      "Well diversified portfolio"
    );
  }

  const result: WalletRisk = {
    level,
    score,
    reasons: finalReasons,
  };

  /* ---------------------------------------------------------------------- */
  /* Debug                                                                  */
  /* ---------------------------------------------------------------------- */

  console.log("================================");
  console.log("[WalletRisk]");
  console.log("Risk :", result.level);
  console.log("Score:", result.score);

  if (result.reasons.length) {
    console.table(
      result.reasons.map(reason => ({
        Reason: reason,
      }))
    );
  }

  console.log("================================");

  return result;
}

export default analyzeWalletRisk;