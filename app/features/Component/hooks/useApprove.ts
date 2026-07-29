"use client";

import { erc20Abi, maxUint256 } from "viem";
import { useWriteContract, usePublicClient, useAccount } from "wagmi";
import { toast } from "sonner";

import { useTokenStore } from "@/app/store/token-store";
import { useSwapStore } from "@/app/store/swap-store";
import { isNativeToken } from "@/app/utills/token";

export function useApprove() {
  const { fromToken } = useTokenStore();
  const { chain } = useAccount(); 
  
  // Ikat public client langsung ke chainId token yang ingin di-swap
  const publicClient = usePublicClient({ chainId: fromToken?.chainId });

  const { quote, setStatus, setError } = useSwapStore();
  const { writeContractAsync, data: hash, isPending } = useWriteContract();

  async function approve() {
    try {
      setError(null);

      if (!fromToken) {
        throw new Error("Token not selected");
      }

      if (isNativeToken(fromToken)) {
        return null;
      }

      const spender = quote?.calldata?.to as `0x${string}` | undefined;

      if (!spender) {
        throw new Error("Approval spender missing");
      }

      if (!publicClient) {
        throw new Error("Public client unavailable");
      }

      setStatus("approving");
      toast.loading("Requesting approval in wallet...", { id: "approve" });

      // Tambahkan parameter chainId untuk mencegah silent error dari Wagmi
      const txHash = await writeContractAsync({
        chainId: fromToken.chainId, // WAJIB ADA di Wagmi v2
        address: fromToken.address as `0x${string}`,
        abi: erc20Abi,
        functionName: "approve",
        args: [spender, maxUint256],
      });

      toast.loading("Waiting for blockchain confirmation...", { id: "approve" });

      // Menunggu receipt pada jaringan yang tepat
      await publicClient.waitForTransactionReceipt({
        hash: txHash,
      });

      toast.success("Token approved successfully!", { id: "approve" });
      
      // ✅ PERBAIKAN: Ubah status kembali ke "idle" agar UI bisa pindah ke tombol Swap
      setStatus("idle");

      return txHash;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Approval request failed";
      
      // Menyederhanakan pesan error bawaan Wagmi yang terlalu panjang di UI
      const cleanMessage = message.includes("User rejected") 
        ? "Transaction rejected in wallet." 
        : message;

      toast.error(cleanMessage, { id: "approve" });
      
      // Jika error (misal user reject), kembalikan status agar tidak nyangkut
      setStatus("idle"); 
      setError(cleanMessage);
      
      throw error;
    }
  }

  return {
    approve,
    approveHash: hash,
    approving: isPending,
  };
}