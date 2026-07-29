export const FiatCurrencies = [
  "IDR",
  "USD",
  "EUR",
  "GBP",
  "JPY",
  "SGD",
] as const;

export type FiatCurrency =
  (typeof FiatCurrencies)[number];

export const CryptoCurrencies = [
  "USDT",
  "USDC",
  "ETH",
  "BTC",
  "BNB",
  "MATIC",
  "BASE",
  "ESDS",
] as const;

export type CryptoCurrency =
  (typeof CryptoCurrencies)[number];

export function isFiatCurrency(
  value: string,
): value is FiatCurrency {
  return FiatCurrencies.includes(
    value as FiatCurrency,
  );
}

export function isCryptoCurrency(
  value: string,
): value is CryptoCurrency {
  return CryptoCurrencies.includes(
    value as CryptoCurrency,
  );
}

export function getCurrencySymbol(
  currency: string,
) {
  switch (currency.toUpperCase()) {
    case "IDR":
      return "Rp";

    case "USD":
      return "$";

    case "EUR":
      return "€";

    case "GBP":
      return "£";

    case "JPY":
      return "¥";

    case "SGD":
      return "S$";

    default:
      return currency;
  }
}

export function formatFiat(
  amount: number,
  currency = "IDR",
) {
  return new Intl.NumberFormat(
    "id-ID",
    {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    },
  ).format(amount);
}

export function formatCrypto(
  amount: number,
  symbol = "USDT",
  decimals = 6,
) {
  return `${amount.toLocaleString(
    "en-US",
    {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals,
    },
  )} ${symbol}`;
}

export function parseCurrency(
  value: string,
) {
  return Number(
    value.replace(/[^\d.-]/g, ""),
  );
}

export function roundCurrency(
  value: number,
  decimals = 2,
) {
  return Number(
    value.toFixed(decimals),
  );
}

export function convertAmount(
  amount: number,
  rate: number,
) {
  return amount * rate;
}

export function percentageChange(
  oldValue: number,
  newValue: number,
) {
  if (oldValue === 0) return 0;

  return (
    ((newValue - oldValue) /
      oldValue) *
    100
  );
}