import type {
  MoralisWallet,
} from "../moralis.service";

import type {
  WalletAnalysis,
} from "./walletAnalyzer";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface WalletActivity {

  activityLevel:
    | "LOW"
    | "MEDIUM"
    | "HIGH";

  investorType:
    | "Holder"
    | "Trader"
    | "DeFi User"
    | "Whale"
    | "Unknown";

  chainActivity: string[];

  protocolActivity: string[];

  observations: string[];

}

/* -------------------------------------------------------------------------- */
/* Wallet Activity                                                            */
/* -------------------------------------------------------------------------- */

export function analyzeWalletActivity(
  wallet: MoralisWallet,
  analysis: WalletAnalysis
): WalletActivity {

  const chainActivity =
    wallet.chains;

  const protocolActivity =
    wallet.protocols.map(
      (protocol) =>
        protocol.name
    );

  /* ---------------------------------------------------------------------- */
  /* Assets                                                                 */
  /* ---------------------------------------------------------------------- */

  const hasNative =

    wallet.native &&
    wallet.native.usd > 0;

  const assetCount =

    wallet.tokenCount +
    (hasNative ? 1 : 0);

  /* ---------------------------------------------------------------------- */
  /* Activity Score                                                         */
  /* ---------------------------------------------------------------------- */

  const score =

    chainActivity.length +

    wallet.protocolCount +

    Math.min(
      assetCount,
      10
    );

  let activityLevel:
    | "LOW"
    | "MEDIUM"
    | "HIGH" =
    "LOW";

  if (
    score >= 15
  ) {

    activityLevel =
      "HIGH";

  } else if (
    score >= 7
  ) {

    activityLevel =
      "MEDIUM";

  }

  /* ---------------------------------------------------------------------- */
  /* Investor Type                                                          */
  /* ---------------------------------------------------------------------- */

  let investorType:
    | "Holder"
    | "Trader"
    | "DeFi User"
    | "Whale"
    | "Unknown" =
    "Unknown";

  if (
    wallet.totalUsd >=
    1_000_000
  ) {

    investorType =
      "Whale";

  } else if (
    wallet.protocolCount >=
    5
  ) {

    investorType =
      "DeFi User";

  } else if (

    assetCount >= 10 &&

    wallet.chains.length >= 3

  ) {

    investorType =
      "Trader";

  } else if (

    hasNative ||

    wallet.tokenCount > 0

  ) {

    investorType =
      "Holder";

  }

  const observations: string[] = [];

  /* ---------------------------------------------------------------------- */
  /* Observations                                                           */
  /* ---------------------------------------------------------------------- */

  if (
    chainActivity.length
  ) {

    observations.push(
      `Chains: ${chainActivity.join(", ")}`
    );

  }

  if (
    protocolActivity.length
  ) {

    observations.push(
      `Protocols: ${protocolActivity.length}`
    );

  }

  if (
    hasNative
  ) {

    observations.push(
      `Native: ${wallet.native.symbol}`
    );

  }
    if (
    analysis.largestHolding &&
    analysis.largestHolding.percent >= 70
  ) {

    observations.push(
      `Concentrated: ${analysis.largestHolding.symbol} (${analysis.largestHolding.percent}%)`
    );

  }

  if (
    wallet.protocolCount >= 3
  ) {

    observations.push(
      "Active DeFi user"
    );

  }

  if (
    wallet.totalUsd >=
    100_000
  ) {

    observations.push(
      "Large portfolio"
    );

  }

  if (
    wallet.totalUsd === 0
  ) {

    observations.push(
      "Empty wallet"
    );

  } else if (

    wallet.totalUsd < 100

  ) {

    observations.push(
      "Small portfolio"
    );

  }

  if (

    !hasNative &&

    wallet.tokenCount === 0 &&

    wallet.protocolCount === 0

  ) {

    observations.push(
      "Inactive"
    );

  }

  /* ---------------------------------------------------------------------- */
  /* Debug                                                                  */
  /* ---------------------------------------------------------------------- */

  console.log(
    "================================"
  );

  console.log(
    "[WalletActivity]"
  );

  console.log(
    "Portfolio :",
    `$${wallet.totalUsd.toFixed(2)}`
  );

  console.log(
    "Assets :",
    assetCount
  );

  console.log(
    "Native :",
    hasNative
      ? `${wallet.native.balance} ${wallet.native.symbol}`
      : "-"
  );

  console.log(
    "Level :",
    activityLevel
  );

  console.log(
    "Investor :",
    investorType
  );

  console.log(
    "Chains :",
    chainActivity.join(", ") || "-"
  );

  console.log(
    "Protocols :",
    protocolActivity.length
  );

  console.table(
    observations.map(
      (item) => ({
        Observation: item,
      })
    )
  );

  console.log(
    "================================"
  );

  return {

    activityLevel,

    investorType,

    chainActivity,

    protocolActivity,

    observations,

  };

}

export default analyzeWalletActivity;