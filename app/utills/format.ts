export function formatTokenAmount(
  value: string | number | undefined,
  decimals = 6
) {
  if (value === undefined || value === null) {
    return "-";
  }

  const num = Number(value);

  if (!Number.isFinite(num)) {
    return "-";
  }

  if (num === 0) {
    return "0";
  }

  if (num < 0.000001) {
    return "<0.000001";
  }

  return num.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function formatUsd(
  value: string | number | undefined
) {
  const num = Number(value ?? 0);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(
    Number.isFinite(num) ? num : 0
  );
}

export function formatPercent(
  value: string | number | undefined
) {
  const num = Number(
    String(value).replace("%", "")
  );

  if (!Number.isFinite(num)) {
    return "-";
  }

  return `${num.toFixed(2)}%`;
}

export function formatGasFee(
  value: string | number | undefined,
  symbol?: string
) {
  const num = Number(value);

  if (!Number.isFinite(num)) {
    return "-";
  }

  const token =
    symbol && symbol.length > 0
      ? symbol
      : "";

  return `${formatTokenAmount(num)} ${token}`.trim();
}