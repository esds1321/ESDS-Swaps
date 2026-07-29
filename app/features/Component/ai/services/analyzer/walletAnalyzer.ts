import type {
  MoralisWallet,
  MoralisToken,
} from "../moralis.service";

import type {
  WalletScore,
} from "./walletScore";

import {
  calculateWalletScore,
} from "./walletScore";

import type {
  WalletRisk,
} from "./walletRisk";

import {
  analyzeWalletRisk,
} from "./walletRisk";

import {
  buildWalletSummary,
} from "./walletSummary";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface WalletHolding {

  symbol: string;

  usd: number;

  percent: number;

}

export interface WalletAnalysis {

  address: string;

  totalUsd: number;

  chains: string[];

  totalTokens: number;

  totalProtocols: number;

  stablecoinUsd: number;

  largestHolding: WalletHolding | null;

  topHoldings: WalletHolding[];

  protocols: string[];

  score: WalletScore;

  risk: WalletRisk;

  summary: string;

}

/* -------------------------------------------------------------------------- */
/* Stablecoins                                                                */
/* -------------------------------------------------------------------------- */

const STABLES = new Set([

  "USDT",
  "USDC",
  "DAI",
  "FDUSD",
  "TUSD",
  "USDE",
  "USDD",
  "FRAX",

]);

/* -------------------------------------------------------------------------- */
/* Internal Asset Type                                                        */
/* -------------------------------------------------------------------------- */

interface Asset {

  symbol: string;

  usd_value: number;

}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function percentOf(
  value: number,
  total: number
): number {

  if (total <= 0) {
    return 0;
  }

  return Number(

    (
      value /
      total *
      100
    ).toFixed(1)

  );

}

function buildAssets(
  wallet: MoralisWallet
): Asset[] {

  const assets: Asset[] = [];

  /* ---------------------------------------------------------------------- */
  /* Native Coin                                                            */
  /* ---------------------------------------------------------------------- */

  if (
    wallet.native &&
    wallet.native.usd > 0
  ) {

    assets.push({

      symbol:
        wallet.native.symbol,

      usd_value:
        wallet.native.usd,

    });

  }

  /* ---------------------------------------------------------------------- */
  /* ERC20 Tokens                                                           */
  /* ---------------------------------------------------------------------- */

  for (const token of wallet.tokens) {

    assets.push({

      symbol:
        token.symbol,

      usd_value:
        token.usd_value,

    });

  }

  return assets.sort(

    (a, b) =>

      b.usd_value -
      a.usd_value

  );

}

/* -------------------------------------------------------------------------- */
/* Wallet Analyzer                                                            */
/* -------------------------------------------------------------------------- */

export function analyzeWallet(
  wallet: MoralisWallet
): WalletAnalysis {

  const totalUsd =
    wallet.totalUsd;

  const chains =
    wallet.chains;

  const denominator =
    totalUsd > 0
      ? totalUsd
      : 1;

  /* ---------------------------------------------------------------------- */
  /* Build Assets                                                           */
  /* ---------------------------------------------------------------------- */

  const assets =
    buildAssets(wallet);

  /* ---------------------------------------------------------------------- */
  /* Stablecoins                                                            */
  /* ---------------------------------------------------------------------- */

  const stablecoinUsd =
    wallet.tokens

      .filter(

        (token) =>

          STABLES.has(
            token.symbol.toUpperCase()
          )

      )

      .reduce(

        (
          sum,
          token
        ) =>

          sum +
          token.usd_value,

        0

      );

  /* ---------------------------------------------------------------------- */
  /* Largest Holding                                                        */
  /* ---------------------------------------------------------------------- */

  const largest =
    assets[0] ??
    null;

  const largestHolding =
    largest
      ? {

          symbol:
            largest.symbol,

          usd:
            largest.usd_value,

          percent:
            percentOf(
              largest.usd_value,
              denominator
            ),

        }
      : null;

  /* ---------------------------------------------------------------------- */
  /* Top Holdings                                                           */
  /* ---------------------------------------------------------------------- */

  const topHoldings =
    assets

      .slice(0, 5)

      .map(

        (asset) => ({

          symbol:
            asset.symbol,

          usd:
            asset.usd_value,

          percent:
            percentOf(
              asset.usd_value,
              denominator
            ),

        })

      );

  /* ---------------------------------------------------------------------- */
  /* Protocols                                                              */
  /* ---------------------------------------------------------------------- */

  const protocols =
    wallet.protocols.map(

      (protocol) =>

        protocol.name

    );

  /* ---------------------------------------------------------------------- */
  /* Score & Risk                                                           */
  /* ---------------------------------------------------------------------- */

  const score =
    calculateWalletScore(
      wallet
    );

  const risk =
    analyzeWalletRisk(
      wallet
    );
      /* ---------------------------------------------------------------------- */
  /* Build Analysis                                                         */
  /* ---------------------------------------------------------------------- */

  const analysis: WalletAnalysis = {

    address:
      wallet.address,

    totalUsd,

    chains,

    totalTokens:
      wallet.tokenCount,

    totalProtocols:
      wallet.protocolCount,

    stablecoinUsd,

    largestHolding,

    topHoldings,

    protocols,

    score,

    risk,

    summary: "",

  };

  /* ---------------------------------------------------------------------- */
  /* Summary                                                                */
  /* ---------------------------------------------------------------------- */

  analysis.summary =
    buildWalletSummary(
      wallet,
      analysis,
      risk,
      score
    ).summary;

  /* ---------------------------------------------------------------------- */
  /* Debug                                                                  */
  /* ---------------------------------------------------------------------- */

  console.log(
    "================================"
  );

  console.log(
    "[WalletAnalyzer]"
  );

  console.log(
    "Address :",
    analysis.address
  );

  console.log(
    "Value :",
    `$${analysis.totalUsd.toFixed(2)}`
  );

  console.log(
    "Chains :",
    analysis.chains.join(", ") ||
      "-"
  );

  console.log(
    "Assets :",
    analysis.totalTokens
  );

  console.log(
    "Protocols :",
    analysis.totalProtocols
  );

  console.log(
    "Stablecoins :",
    `$${analysis.stablecoinUsd.toFixed(2)}`
  );

  console.log(
    "Score :",
    analysis.score.score
  );

  console.log(
    "Risk :",
    analysis.risk.level
  );

  if (wallet.native.usd > 0) {

    console.log(
      "Native :",
      `${wallet.native.balance} ${wallet.native.symbol} ($${wallet.native.usd.toFixed(2)})`
    );

  }

  if (
    analysis.largestHolding
  ) {

    console.log(
      "Largest :",
      `${analysis.largestHolding.symbol} ($${analysis.largestHolding.usd.toFixed(2)}) ${analysis.largestHolding.percent}%`
    );

  }

  if (
    analysis.topHoldings.length
  ) {

    console.log(
      "Top Holdings:"
    );

    console.table(
      analysis.topHoldings
    );

  }

  if (
    analysis.protocols.length
  ) {

    console.log(
      "Protocols:"
    );

    console.table(
      analysis.protocols
    );

  }

  console.log(
    "================================"
  );

  return analysis;

}

/* -------------------------------------------------------------------------- */
/* Export                                                                     */
/* -------------------------------------------------------------------------- */

export default analyzeWallet;