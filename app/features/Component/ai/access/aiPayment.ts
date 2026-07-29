import { AI_PAYMENT_ABI } from "@/app/features/Component/ai/contract/aiAbi"

export const AI_PAYMENT = {
  address:
    "0x0000000000000000000000000000000000000000" as `0x${string}`,

  abi: AI_PAYMENT_ABI,

  chainId: undefined,
} as const;

export default AI_PAYMENT;