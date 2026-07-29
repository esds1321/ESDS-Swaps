export interface ExecuteSwapParams {
  calldata: {
    to: string;
    data: string;
    value: string;
  };

  chainId: number;
}