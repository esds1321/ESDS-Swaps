"use client";

import { useEffect } from "react";
import { formatUnits, parseUnits } from "viem";
import { useAccount } from "wagmi";

import { getQuote } from "@/app/features/Component/services/quote";
import { useDebounce } from "./useDebounce";

import { useChainStore } from "@/app/store/chain-store";
import { useSwapStore } from "@/app/store/swap-store";
import { useTokenStore } from "@/app/store/token-store";

import { isSameToken } from "@/app/utills/token";

export function useQuote() {
  const { address } = useAccount();

  const {
    fromToken,
    toToken,
    fromAmount,
    setToAmount,
  } = useTokenStore();

  const {
    fromChain,
    toChain,
  } = useChainStore();

  const {
    slippage,
    setQuote,
    setLoading,
    setQuoteUpdatedAt,
    setQuoteExpiresAt,
  } = useSwapStore();

  const debouncedAmount = useDebounce(fromAmount, 400);

  useEffect(() => {
    let cancelled = false;
    let inFlight = false; // Mencegah penumpukan request dari setInterval jika koneksi lambat

    async function fetchQuote() {
      // Memastikan tidak ada request ganda yang berjalan bersamaan
      if (inFlight) return;

      if (!address || !fromToken || !toToken) {
        clearQuote();
        return;
      }

      if (!debouncedAmount || Number(debouncedAmount) <= 0) {
        clearQuote();
        return;
      }

      if (isSameToken(fromToken, toToken)) {
        clearQuote();
        return;
      }

      try {
        inFlight = true;
        setLoading(true);

        const amount = parseUnits(
          debouncedAmount,
          fromToken.decimals
        ).toString();

        const quote = await getQuote({
          originChainId: fromChain.id,
          destinationChainId: toChain.id,
          originCurrency: fromToken.address,
          destinationCurrency: toToken.address,
          senderAddress: address,
          amount,
          slippage,
        });

        if (cancelled) return;

        console.log("[Delora Quote Success]", quote);

        const amountOut = formatUnits(
          BigInt(quote?.amountOut || "0"),
          toToken.decimals
        );

        const minimumReceived = formatUnits(
          BigInt(quote?.minimumReceived || quote?.amountOut || "0"),
          toToken.decimals
        );

        setToAmount(amountOut);

        setQuote({
          amountOut,
          minimumReceived,
          calldata: quote?.calldata ?? null,
          route: quote?.route || "-",
          bridge: quote?.bridge || "-",
          dex: quote?.dex || "-",
          estimatedTime: quote?.estimatedTime || "-",
          networkFee: {
            amount: quote?.networkFee?.amount || "0", // FIX: Mengisi nilai asli, bukan string kosong
            symbol: quote?.networkFee?.symbol || "",
          },
          priceImpact: quote?.priceImpact || "-",
          warnings: quote?.warnings ?? [],
          feeBreakdown: quote?.feeBreakdown ?? [],
        });

        console.log("===== QUOTE TO STORE =====");
        console.log({
          networkFee: quote?.networkFee?.amount,
          networkFeeSymbol: quote?.networkFee?.symbol,
          priceImpact: quote?.priceImpact,
          route: quote?.route,
        });
        console.log("==========================");

        const now = Date.now();
        setQuoteUpdatedAt(now);
        setQuoteExpiresAt(now + 15_000);

      } catch (error: any) {
        if (cancelled) return;

        console.warn("[Quote Error Handled]", error);
        
        // Mengambil pesan error dari API jika ada (seperti "No adapters available")
        const rawErrorMessage = error?.message || "Gagal mendapatkan rute swap.";
        let cleanMessage = rawErrorMessage;

        try {
          // Mengantisipasi jika error berformat JSON string
          const parsed = JSON.parse(rawErrorMessage);
          cleanMessage = parsed.message || cleanMessage;
        } catch (_) {}

        // Mengosongkan data lama tetapi mengirimkan pesan error ke komponen UI via 'warnings'
        setToAmount("");
        setQuote({
          amountOut: "",
          minimumReceived: "-",
          route: "-",
          bridge: "-",
          dex: "-",
          estimatedTime: "-",
          networkFee: { amount: "0", symbol: "" },
          priceImpact: "-",
          calldata: null,
          warnings: [cleanMessage], // FIX: Inject error agar user tahu kenapa swap gagal
          feeBreakdown: [],
        });

        setQuoteUpdatedAt(0);
        setQuoteExpiresAt(0);
      } finally {
        inFlight = false;
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    function clearQuote() {
      setToAmount("");
      setQuote({
        amountOut: "",
        minimumReceived: "-",
        route: "-",
        bridge: "-",
        dex: "-",
        estimatedTime: "-",
        networkFee: { amount: "0", symbol: "" },
        priceImpact: "-",
        calldata: null,
        warnings: [],
        feeBreakdown: [],
      });
      setQuoteUpdatedAt(0);
      setQuoteExpiresAt(0);
    }

    // Eksekusi pertama kali saat parameter berubah
    fetchQuote();

    // Jalankan interval real-time polling setiap 15 detik
    const timer = setInterval(fetchQuote, 15000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [
    address,
    debouncedAmount,
    fromChain.id,
    toChain.id,
    fromToken?.address,
    fromToken?.decimals,
    toToken?.address,
    toToken?.decimals,
    slippage,
    setLoading,
    setQuote,
    setQuoteUpdatedAt,
    setQuoteExpiresAt,
    setToAmount,
  ]);
}