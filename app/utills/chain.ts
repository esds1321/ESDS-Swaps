export function getNativeSymbol(
  chainId: number
) {
  switch (chainId) {
    case 1:
      return "ETH";

    case 56:
      return "BNB";

    case 137:
      return "POL";

    case 8453:
      return "ETH";

    case 42161:
      return "ETH";

    default:
      return "ETH";
  }
}