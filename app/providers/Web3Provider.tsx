"use client";

import { useState, useEffect } from "react";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { 
  RainbowKitProvider, 
  lightTheme, 
  darkTheme 
} from "@rainbow-me/rainbowkit";
import { useTheme } from "next-themes"; // <-- Ambil tema aktif dari next-themes

import "@rainbow-me/rainbowkit/styles.css";
import { config } from "@/lib/wagmi";

export default function Web3Provider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme(); // Mendeteksi tema sistem maupun manual ("light" atau "dark")
  const [mounted, setMounted] = useState(false);

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  // Mencegah kesalahan hidrasi (hydration mismatch) saat rendering awal di server
  useEffect(() => {
    setMounted(true);
  }, []);

  // Tentukan tema RainbowKit berdasarkan tema aktif aplikasi kita
  // Jika belum di-mount, kita default ke darkTheme agar tidak ada flash putih mendadak
  const activeRainbowTheme =
    mounted && resolvedTheme === "light"
      ? lightTheme({
          accentColor: "#2563eb", // Warna biru tombol connect (bisa disesuaikan)
          borderRadius: "large",
        })
      : darkTheme({
          accentColor: "#2563eb",
          borderRadius: "large",
        });

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={activeRainbowTheme}>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}