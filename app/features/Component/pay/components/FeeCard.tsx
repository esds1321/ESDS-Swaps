"use client";

import { Orbitron } from "next/font/google";
import {
  Coins,
  Receipt,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";
import { Separator } from "@/app/features/Component/Swaps/ui/separator";

import type {
  ExchangeQuote,
} from "../types/exchange";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface FeeCardProps {
  quote?: ExchangeQuote;
  networkFee?: number;
  serviceFee?: number;
  currency?: string;
  platformFee?: number;
  discount?: number;
}

export default function FeeCard({
  quote,
  networkFee,
  serviceFee,
  currency,
  platformFee = 0,
  discount = 0,
}: FeeCardProps) {
  const finalNetworkFee =
    networkFee ??
    quote?.networkFee ??
    0;

  const finalServiceFee =
    serviceFee ??
    quote?.serviceFee ??
    0;

  const symbol =
    currency ??
    quote?.cryptoSymbol ??
    "";

  const total =
    finalNetworkFee +
    finalServiceFee +
    platformFee -
    discount;

  return (
    <Card
      className={`
        ${orbitron.className}
        rounded-2xl border border-gray-200 bg-background p-5 shadow-sm dark:border-zinc-800
      `}
    >
      <div className="mb-5 flex items-center gap-2">
        <Receipt className="h-5 w-5 shrink-0 text-primary" />
        <h2 className="text-sm font-bold tracking-wide text-foreground sm:text-base">
          Transaction Fees
        </h2>
      </div>

      <div className="space-y-4 text-xs sm:text-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Coins className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="truncate font-medium tracking-normal text-muted-foreground">
              Network Fee
            </span>
          </div>
          <span className="shrink-0 font-semibold tracking-wide text-foreground">
            {finalNetworkFee.toFixed(6)}{" "}
            {symbol}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="truncate font-medium tracking-normal text-muted-foreground">
              Service Fee
            </span>
          </div>
          <span className="shrink-0 font-semibold tracking-wide text-foreground">
            {finalServiceFee.toFixed(6)}{" "}
            {symbol}
          </span>
        </div>

        {platformFee > 0 && (
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <TrendingUp className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="truncate font-medium tracking-normal text-muted-foreground">
                Platform Fee
              </span>
            </div>
            <span className="shrink-0 font-semibold tracking-wide text-foreground">
              {platformFee.toFixed(6)}{" "}
              {symbol}
            </span>
          </div>
        )}

        {discount > 0 && (
          <div className="flex items-center justify-between gap-2 text-green-600 dark:text-green-500">
            <span className="truncate font-medium tracking-normal text-muted-foreground">
              Discount
            </span>
            <span className="shrink-0 font-semibold tracking-wide">
              -{discount.toFixed(6)}{" "}
              {symbol}
            </span>
          </div>
        )}

        <Separator className="my-2" />

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wide text-foreground sm:text-sm">
            Total Fees
          </span>
          <span className="shrink-0 text-sm font-bold tracking-wide text-foreground sm:text-base">
            {total.toFixed(6)}{" "}
            {symbol}
          </span>
        </div>
      </div>
    </Card>
  );
}