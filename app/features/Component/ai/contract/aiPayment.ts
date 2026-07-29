import { base } from "wagmi/chains";
import { AI_PAYMENT_ABI } from "./aiAbi";

/**
 * ESDS AI Payment Contract
 *
 * NEXT_PUBLIC_AI_PAYMENT_ADDRESS=0x...
 */

const address =
  process.env
    .NEXT_PUBLIC_AI_PAYMENT_ADDRESS;

if (!address) {
  throw new Error(
    "NEXT_PUBLIC_AI_PAYMENT_ADDRESS is not defined."
  );
}

export const AI_PAYMENT = {
  address: address as `0x${string}`,
  chainId: base.id,
  abi: AI_PAYMENT_ABI,
} as const;

export default AI_PAYMENT;