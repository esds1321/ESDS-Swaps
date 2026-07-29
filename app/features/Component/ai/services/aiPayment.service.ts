"use client";

export interface AIPaymentResult {
  success: boolean;
  hash?: string;
  error?: string;
}

export async function payAIQuota(): Promise<AIPaymentResult> {
  return {
    success: false,
    error: "Payment service not implemented.",
  };
}