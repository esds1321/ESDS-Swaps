export interface TokenInfo {

  address: `0x${string}`;

  symbol: string;

  name?: string;

  decimals: number;

  chainId: number;

  isNative?: boolean;
  
  logoURI?: string;

}