"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import { FileText, History, X } from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";
import { Button } from "@/app/features/Component/Swaps/ui/button";
import { Separator } from "@/app/features/Component/Swaps/ui/separator";
import { Input } from "@/app/features/Component/Swaps/ui/input";

import { useMerchant } from "../hooks/useMerchant";
import { useInvoice } from "../hooks/useInvoice";
import { usePayment } from "../hooks/usePayment";

import type { ExchangeQuote } from "../types/exchange";
import type { QRCodeData } from "../types/qris";

import FeeCard from "./FeeCard";
import PayButton from "./PayButton";
import InvoiceDialog from "./InvoiceDialog";
import HistoryDialog from "./HistoryDialog";
import PaymentSummary from "./PaymentSummary";
import NetworkSelector from "./NetworkSelector";
// 1. TAMBAHKAN IMPORT INI
import CurrencySelector from "./CurrencySelector";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface PayCardProps {
  onGenerateQr: (qr: QRCodeData) => void;
}

export default function PayCard({ onGenerateQr }: PayCardProps) {
  const [amount, setAmount] = useState("");
  // 2. TAMBAHKAN setCurrency AGAR BISA DIUBAH OLEH SELECTOR
  const [currency, setCurrency] = useState("IDR");
  const [network, setNetwork] = useState("Base");
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const {
    merchant,
    loading: merchantLoading,
    error: merchantError,
  } = useMerchant("ESDS-001928");

  const {
    invoice,
    loading: invoiceLoading,
    error: invoiceError,
  } = useInvoice("INV-20260728-0001");

  const { pay, loading: paymentLoading, status } = usePayment();

  const loading = merchantLoading || invoiceLoading;
  const error = merchantError || invoiceError;
  const fiatAmount = Number(amount);

  const quote: ExchangeQuote = useMemo(() => {
    const cryptoAmount = fiatAmount > 0 ? fiatAmount / 16233.77 : 0;
    const networkFee = 0.18;
    const serviceFee = 0.14;

    return {
      fiatAmount,
      fiatCurrency: currency,
      cryptoAmount,
      cryptoSymbol: invoice?.token ?? "USDT",
      exchangeRate: 16233.77,
      network,
      networkFee,
      serviceFee,
      totalCrypto: cryptoAmount + networkFee + serviceFee,
    };
  }, [fiatAmount, currency, network, invoice]);

  async function handleGeneratePayment() {
    if (!merchant || !invoice || fiatAmount <= 0) {
      return;
    }

    const payment = await pay({
      merchantId: merchant.id,
      merchantName: merchant.name,
      invoiceId: invoice.id,
      amount: fiatAmount,
      currency,
      token: quote.cryptoSymbol,
      network,
      method: "qr",
      type: "pay",
    });

    if (!payment) {
      return;
    }

    onGenerateQr({
      id: payment.id,
      provider: "ESDS",
      value: `esds://pay?paymentId=${payment.id}&merchantId=${merchant.id}&invoiceId=${payment.invoiceId}&amount=${payment.amount}&currency=${payment.currency}&token=${payment.token}&network=${payment.network}`,
      payload: {
        merchantId: merchant.id,
        merchantName: merchant.name,
        invoiceId: payment.invoiceId,
        amount: payment.amount,
        currency: payment.currency,
        token: payment.token,
        network: payment.network,
      },
      createdAt: payment.createdAt,
      expiresAt: payment.expiresAt,
      status: "active",
    });
  }

  return (
    <>
      <Card className={`${orbitron.className} w-full overflow-hidden rounded-2xl border-gray-200 bg-white shadow-xl dark:border-white/5 dark:bg-[#0B0E14] sm:rounded-3xl`}>

        {/* Header */}
        <div className="flex flex-row items-center justify-between p-4 sm:p-5">
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-zinc-100 sm:text-xl">
              ESDS Pay
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 border-gray-200 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5 sm:h-10 sm:w-10"
              onClick={() => setInvoiceOpen(true)}
            >
              <FileText className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 border-gray-200 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5 sm:h-10 sm:w-10"
              onClick={() => setHistoryOpen(true)}
            >
              <History className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Separator className="bg-gray-100 dark:bg-white/5" />

        {/* Body Form */}
        <div className="space-y-5 p-4 sm:space-y-6 sm:p-6">
          {loading && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center text-sm text-gray-600 dark:border-white/5 dark:bg-white/5 dark:text-zinc-400">
              Loading payment...
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-center text-sm text-red-500">
              {error}
            </div>
          )}

          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-zinc-300">
              Payment Amount
            </label>
            <div className="relative">
              <Input
                type="number"
                min={1}
                placeholder="Minimun 5.000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                // Menambahkan styling untuk menyembunyikan panah atas/bawah bawaan browser
                className="h-14 w-full pr-12 text-lg font-semibold border-gray-200 bg-transparent text-gray-900 dark:border-white/10 dark:text-zinc-100 dark:placeholder:text-zinc-600 sm:h-16 sm:text-2xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              {/* Tombol Clear 'X' */}
              {amount && (
                <button
                  type="button"
                  onClick={() => setAmount("")}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
                  aria-label="Clear amount"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Wrapper untuk Currency dan Network Selectors */}
          <div className="flex flex-col gap-4">
            {/* 3. TAMBAHKAN CURRENCY SELECTOR DI SINI (Di atas Network) */}
            <CurrencySelector value={currency} onChange={setCurrency} />

            {/* Network Selector */}
            <NetworkSelector value={network} onChange={setNetwork} />
          </div>

          {/* Pay Button */}
          <PayButton
            status={status}
            amount={quote.fiatAmount}
            currency={quote.fiatCurrency}
            disabled={loading || !!error || fiatAmount <= 0}
            onClick={handleGeneratePayment}
          />
        </div>

        <Separator className="bg-gray-100 dark:bg-white/5" />

        {/* Footer Detail (Fee & Payment Summary) */}
        <div className="space-y-5 p-4 sm:space-y-6 sm:p-6">
          <FeeCard quote={quote} />

          <PaymentSummary quote={quote} merchant={merchant?.name} />
        </div>
      </Card>

      {/* Modals/Dialogs */}
      <InvoiceDialog
        {...({
          open: invoiceOpen,
          onOpenChange: setInvoiceOpen,
          invoice,
          merchant,
        } as any)}
      />

      <HistoryDialog open={historyOpen} onOpenChange={setHistoryOpen} />
    </>
  );
}