import type {
  MoralisWallet,
} from "../moralis.service";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface WalletScore {

  score: number;

  diversification: number;

  stablecoinRatio: number;

  defiRatio: number;

  majorAssetRatio: number;

  concentration: number;

}

/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

const STABLES = new Set([
  "USDT",
  "USDC",
  "DAI",
  "USDE",
  "FDUSD",
]);

const MAJORS = new Set([
  "BTC",
  "WBTC",
  "ETH",
  "WETH",
  "BNB",
  "SOL",
]);

/* -------------------------------------------------------------------------- */
/* Wallet Score                                                               */
/* -------------------------------------------------------------------------- */

export function calculateWalletScore(
  wallet: MoralisWallet
): WalletScore {

  const total =
    wallet.totalUsd;

  if (
    total <= 0
  ) {

    return {

      score: 0,

      diversification: 0,

      stablecoinRatio: 0,

      defiRatio: 0,

      majorAssetRatio: 0,

      concentration: 0,

    };

  }

  const stable =
    wallet.tokens

      .filter(token =>
        STABLES.has(
          token.symbol.toUpperCase()
        )
      )

      .reduce(
        (sum, token) =>
          sum + token.usd_value,
        0
      ) / total;

  const major =
    wallet.tokens

      .filter(token =>
        MAJORS.has(
          token.symbol.toUpperCase()
        )
      )

      .reduce(
        (sum, token) =>
          sum + token.usd_value,
        0
      ) / total;

  const defi =
    Math.min(
      wallet.protocols.reduce(
        (sum, protocol) =>
          sum + protocol.usd_value,
        0
      ) / total,
      1
    );

  const concentration =

    (wallet.tokens[0]?.usd_value ?? 0) /

    total;

  const diversification =

    Math.min(
      wallet.tokenCount,
      20
    ) / 20;

  let score =

    diversification * 35 +

    major * 25 +

    stable * 15 +

    defi * 10 +

    (1 - concentration) * 15;

  score = Math.round(
    Math.max(
      0,
      Math.min(
        100,
        score
      )
    )
  );

  const result: WalletScore = {

    score,

    diversification:
      +(diversification * 100).toFixed(1),

    stablecoinRatio:
      +(stable * 100).toFixed(1),

    defiRatio:
      +(defi * 100).toFixed(1),

    majorAssetRatio:
      +(major * 100).toFixed(1),

    concentration:
      +(concentration * 100).toFixed(1),

  };
    console.log(
    "================================"
  );

  console.log(
    "[WalletScore]"
  );

  console.log(
    "Score :",
    result.score
  );

  console.table({

    Diversification:
      result.diversification,

    Stablecoin:
      result.stablecoinRatio,

    MajorAssets:
      result.majorAssetRatio,

    DeFi:
      result.defiRatio,

    Concentration:
      result.concentration,

  });

  console.log(
    "================================"
  );

  return result;

}

export default calculateWalletScore;