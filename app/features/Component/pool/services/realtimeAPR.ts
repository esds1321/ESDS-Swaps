import { RealtimePoolData } from "../types/realtime";

export const DEFAULT_SWAP_FEE = 0.003;

export function calculateFeeAPR(
  volume24h: number,
  tvlUsd: number,
  fee: number = DEFAULT_SWAP_FEE,
): number {
  if (tvlUsd <= 0) return 0;

  const dailyFees = volume24h * fee;

  return (dailyFees * 365 * 100) / tvlUsd;
}

export function calculateRewardAPR(
  rewardPerYearUsd: number,
  tvlUsd: number,
): number {
  if (tvlUsd <= 0) return 0;

  return (rewardPerYearUsd * 100) / tvlUsd;
}

export function calculateTotalAPR(
  feeApr: number,
  rewardApr: number,
): number {
  return feeApr + rewardApr;
}

export function updateAPR(
  pool: RealtimePoolData,
): RealtimePoolData {
  const feeApr = calculateFeeAPR(
    pool.volume24h,
    pool.tvlUsd,
  );

  const rewardApr = pool.rewardApr ?? 0;

  return {
    ...pool,
    feeApr,
    rewardApr,
    totalApr: feeApr + rewardApr,
  };
}