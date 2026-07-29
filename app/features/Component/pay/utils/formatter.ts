export function formatCurrency(
  amount: number,
  currency = "IDR",
  locale = "id-ID",
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(
  value: number,
  decimals = 2,
) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatCrypto(
  amount: number,
  symbol = "USDT",
  decimals = 6,
) {
  return `${amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  })} ${symbol}`;
}

export function formatPercent(
  value: number,
  decimals = 2,
) {
  return `${value.toFixed(decimals)}%`;
}

export function formatDate(
  value: Date | string,
  locale = "id-ID",
) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatDateOnly(
  value: Date | string,
  locale = "id-ID",
) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function formatTime(
  value: Date | string,
  locale = "id-ID",
) {
  return new Intl.DateTimeFormat(locale, {
    timeStyle: "short",
  }).format(new Date(value));
}

export function shortenHash(
  hash?: string,
  start = 6,
  end = 4,
) {
  if (!hash) return "-";

  if (hash.length <= start + end) {
    return hash;
  }

  return `${hash.slice(0, start)}...${hash.slice(-end)}`;
}

export function shortenAddress(
  address?: string,
) {
  if (!address) return "-";

  return shortenHash(address, 6, 4);
}

export function capitalize(
  text: string,
) {
  if (!text) return "";

  return (
    text.charAt(0).toUpperCase() +
    text.slice(1)
  );
}

export function titleCase(
  text: string,
) {
  return text.replace(
    /\w\S*/g,
    (word) =>
      word.charAt(0).toUpperCase() +
      word.substring(1).toLowerCase(),
  );
}

export function formatStatus(
  status: string,
) {
  return status
    .replace(/_/g, " ")
    .replace(
      /\b\w/g,
      (char) => char.toUpperCase(),
    );
}

export function copyText(
  text: string,
) {
  return navigator.clipboard.writeText(
    text,
  );
}