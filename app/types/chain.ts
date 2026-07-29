export interface NativeCurrency {
  name: string;
  symbol: string;
  decimals: number;
  
}

export interface ChainInfo {
  /**
   * EVM Chain ID
   */
  id: number;

  /**
   * Full name
   * Example:
   * Ethereum
   * Base
   * Polygon
   */
  name: string;

  /**
   * Short display name
   * Example:
   * ETH
   * BASE
   * POL
   */
  shortName: string;

  /**
   * Native token symbol
   * Example:
   * ETH
   * BNB
   * POL
   */
  symbol: string;

  /**
   * RPC Endpoint
   */
  rpc?: string;

  /**
   * Explorer URL
   */
  explorer?: string;

  /**
   * Chain icon (optional)
   */
  icon?: string;

  /**
   * Main chain logo
   */
  logo: string;

  /**
   * Brand color
   * Example:
   * #627EEA
   */
  color?: string;

  /**
   * CoinGecko ID
   * Digunakan sebagai fallback price API
   */
  coingeckoId?: string;

  /**
   * Apakah chain aktif di ESDS
   */
  enabled?: boolean;

  /**
   * Native currency
   */
  nativeCurrency: NativeCurrency;
}