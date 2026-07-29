"use client";

import { Hex, formatUnits } from "viem";
import {
  useAccount,
  useEstimateGas,
  useGasPrice,
} from "wagmi";

import { useSwapStore } from "@/app/store/swap-store";
import { useChainStore } from "@/app/store/chain-store";

export interface NetworkFeeData {
  fee: bigint | null;
  formatted: string;
  symbol: string;
  loading: boolean;
}

function getChainNativeSymbol(chainId: number): string {
  switch (chainId) {
    case 1:
    case 10:
    case 42161:
    case 8453: 
      return "ETH"; 
    case 56:
    case 97: 
      return "BNB"; 
    case 137:
    case 80002: 
      return "POL"; 
    default:
      return "ETH";
  }
}

export function useNetworkFee(): NetworkFeeData {
  const { address } = useAccount();
  const { quote } = useSwapStore();
  const { fromChain } = useChainStore();

  const symbol = getChainNativeSymbol(fromChain.id);

  const {
    data: gasPrice,
    isLoading: gasPriceLoading,
  } = useGasPrice({
    chainId: fromChain.id,
  });

  const {
    data: gasLimit,
    isLoading: gasLimitLoading,
  } = useEstimateGas({
    chainId: fromChain.id,
    account: address,
    to: quote?.calldata?.to,
    data: quote?.calldata?.data as Hex | undefined,
    value: quote?.calldata?.value
      ? BigInt(quote.calldata.value)
      : undefined,
    query: {
      enabled: Boolean(address && quote?.calldata),
    },
  });

  // PERBAIKAN 1: Jika wallet gagal mengestimasi gas (biasanya karena token belum di-approve), 
  // kita berikan fallback nilai rata-rata transaksi swap (300.000 gas limit).
  const safeGasLimit = gasLimit || 300000n;

  // Pastikan kita hanya menghitung fee jika calldata swap sudah tersedia
  const fee = gasPrice && quote?.calldata ? safeGasLimit * gasPrice : null;

  // PERBAIKAN 2: Gunakan Intl.NumberFormat untuk format desimal yang cerdas (Fleksibel 2 - 8 desimal)
  let formatted = "0.00";
  if (fee) {
    const feeAsNumber = Number(formatUnits(fee, 18));
    
    formatted = feeAsNumber.toLocaleString("en-US", {
      minimumFractionDigits: 2, // Minimal 2 angka di belakang koma (misal: 0.01)
      maximumFractionDigits: 8, // Maksimal 8 angka (misal: 0.00004501)
    });
  }

  return {
    fee,
    formatted,
    symbol,
    loading: gasPriceLoading || gasLimitLoading,
  };
}