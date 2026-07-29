export interface ExchangeResponse {
  rate: number;

  provider: string;

  updatedAt: string;
}

const API = "/api/exchange";

export async function getExchangeRate(
  from: string,
  to: string,
): Promise<ExchangeResponse> {
  const res = await fetch(
    `${API}?from=${from}&to=${to}`,
  );

  if (!res.ok) {
    throw new Error(
      "Unable to fetch exchange rate.",
    );
  }

  return res.json();
}

export async function convertCurrency(
  amount: number,
  from: string,
  to: string,
) {
  const {
    rate,
  } = await getExchangeRate(
    from,
    to,
  );

  return {
    rate,

    converted: amount * rate,
  };
}