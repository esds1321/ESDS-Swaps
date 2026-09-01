"use client";

import { useEffect } from "react";
import { useTokenBalance } from "./useTokenBalance";

export function useWalletBalance() {
  const {
    balance,
    isLoading,
    refetch,
  } = useTokenBalance();

  // Tambahkan Auto-Refresh (Polling)
  useEffect(() => {
    // Pastikan refetch tersedia
    if (typeof refetch === "function") {
      // Set interval untuk memperbarui saldo setiap 5 detik (5000 milidetik)
      const intervalId = setInterval(() => {
        refetch();
      }, 5000); 

      // Bersihkan interval saat komponen yang memanggil hook ini di-unmount
      return () => clearInterval(intervalId);
    }
  }, [refetch]);

  return {
    data: {
      formatted: balance,
    },
    loading: isLoading,
    refetch,
  };
}