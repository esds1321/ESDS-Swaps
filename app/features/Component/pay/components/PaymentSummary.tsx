"use client";

import { useState } from "react";
import {
  ArrowRight,
  Coins,
  CreditCard,
  Landmark,
  Wallet,
  ChevronDown,
} from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";
import { Separator } from "@/app/features/Component/Swaps/ui/separator";

import type { ExchangeQuote } from "../types/exchange";

interface PaymentSummaryProps {
  quote?: ExchangeQuote;
  amount?: number;
  fiat?: string;
  cryptoAmount?: number;
  cryptoSymbol?: string;
  network?: string;
  merchant?: string;
  exchangeRate?: string;
  serviceFee?: number;
  networkFee?: number;
  total?: number;
}

export default function PaymentSummary({
  quote,
  amount,
  fiat,
  cryptoAmount,
  cryptoSymbol,
  network,
  merchant,
  exchangeRate,
  serviceFee,
  networkFee,
  total,
}: PaymentSummaryProps) {
  // State untuk mengontrol buka/tutup rincian (mode mobile)
  const [showDetails, setShowDetails] = useState(false);

  const fiatAmount = amount ?? quote?.fiatAmount ?? 0;
  const fiatCurrency = fiat ?? quote?.fiatCurrency ?? "";
  const crypto = cryptoAmount ?? quote?.cryptoAmount ?? 0;
  const symbol = cryptoSymbol ?? quote?.cryptoSymbol ?? "";
  const networkName = network ?? quote?.network ?? "";
  const service = serviceFee ?? quote?.serviceFee ?? 0;
  const networkCost = networkFee ?? quote?.networkFee ?? 0;

  const finalTotal = total ?? quote?.totalCrypto ?? crypto + service + networkCost;

  const rate =
    exchangeRate ??
    (quote
      ? `1 ${quote.cryptoSymbol} = ${quote.exchangeRate.toLocaleString()} ${quote.fiatCurrency}`
      : undefined);

  return (
    <Card className="rounded-2xl border border-gray-200 bg-background p-4 shadow-sm dark:border-zinc-800 sm:p-5">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <CreditCard className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Payment Summary</h2>
      </div>

      <div className="space-y-4">
        {/* === Info Utama (Selalu Tampil) === */}
        {merchant && (
          <div className="flex items-center justify-between gap-4 text-sm sm:text-base">
            <div className="flex shrink-0 items-center gap-2">
              <Landmark className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Merchant</span>
            </div>
            {/* truncate mencegah nama merchant panjang merusak layout */}
            <span className="truncate text-right font-medium text-foreground">
              {merchant}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 text-sm sm:text-base">
          <div className="flex shrink-0 items-center gap-2">
            <Wallet className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Invoice</span>
          </div>
          <span className="font-semibold text-foreground">
            {fiatCurrency} {fiatAmount.toLocaleString()}
          </span>
        </div>

        {/* === Tombol Toggle "V" untuk Rincian Tambahan === */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex w-full items-center justify-center gap-1 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
        >
          <span>{showDetails ? "Hide Details" : "Show Details"}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              showDetails ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* === Rincian Tambahan (Bisa Dilipat/Expand) === */}
        {showDetails && (
          <div className="space-y-3 animate-in slide-in-from-top-2 fade-in duration-200 text-sm sm:text-base">
            <div className="flex items-center justify-between gap-4">
              <div className="flex shrink-0 items-center gap-2">
                <Coins className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Crypto</span>
              </div>
              <span className="truncate text-right font-medium text-foreground">
                {crypto.toFixed(6)} {symbol}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="shrink-0 text-muted-foreground">Network</span>
              <span className="truncate text-right font-medium text-foreground">{networkName}</span>
            </div>

            {rate && (
              <div className="flex items-center justify-between gap-4">
                <span className="shrink-0 text-muted-foreground">Rate</span>
                <span className="truncate text-right text-xs font-medium text-foreground sm:text-sm">{rate}</span>
              </div>
            )}

            <div className="flex items-center justify-between gap-4">
              <span className="shrink-0 text-muted-foreground">Service Fee</span>
              <span className="truncate text-right font-medium text-foreground">
                {service.toFixed(6)} {symbol}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="shrink-0 text-muted-foreground">Network Fee</span>
              <span className="truncate text-right font-medium text-foreground">
                {networkCost.toFixed(6)} {symbol}
              </span>
            </div>
          </div>
        )}

        <Separator className="my-2" />

        {/* === Total Pembayaran (Selalu Tampil) === */}
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 text-sm font-semibold text-foreground sm:text-base">
            Total Payment
          </span>
          <div className="overflow-hidden text-right">
            <p className="truncate text-lg font-bold text-foreground sm:text-xl">
              {finalTotal.toFixed(6)} {symbol}
            </p>
            <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              <ArrowRight className="h-3 w-3 shrink-0" />
              <span className="truncate">
                {fiatCurrency} {fiatAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}