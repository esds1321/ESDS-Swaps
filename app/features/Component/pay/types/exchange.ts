export interface ExchangeRate {
  baseCurrency: string;

  quoteCurrency: string;

  rate: number;

  provider: string;

  updatedAt: string;
}

export interface ExchangeQuote {
  fiatAmount: number;

  fiatCurrency: string;

  cryptoAmount: number;

  cryptoSymbol: string;

  network: string;

  exchangeRate: number;

  networkFee: number;

  serviceFee: number;

  totalCrypto: number;

  slippage?: number;
}

export interface PriceFeed {
  symbol: string;

  name: string;

  price: number;

  currency: string;

  change24h: number;

  marketCap?: number;

  volume24h?: number;

  updatedAt: string;
}

export interface ConvertCurrencyRequest {
  amount: number;

  from: string;

  to: string;
}

export interface ConvertCurrencyResponse {
  success: boolean;

  amount: number;

  from: string;

  to: string;

  rate: number;

  convertedAmount: number;

  updatedAt: string;
}

export interface ExchangeProvider {
  id: string;

  name: string;

  enabled: boolean;
}

export interface ExchangeState {
  loading: boolean;

  provider: string;

  rates: ExchangeRate[];

  prices: PriceFeed[];

  selectedCurrency: string;

  selectedToken: string;

  lastUpdated?: string;

  error?: string;
}