export interface QuoteRequest {
  fromChain: number;
  toChain: number;

  fromToken: string;
  toToken: string;

  amount: string;
}

export interface QuoteResponse {
  amountOut: string;

  priceImpact: string;

  networkFee: string;

  minimumReceived: string;

  route: string;
}