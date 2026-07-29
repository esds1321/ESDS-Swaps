"use client";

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
    <Card className="rounded-2xl border border-gray-200 bg-background p-5 shadow-sm dark:border-zinc-800">
      <div className="mb-5 flex items-center gap-2">
        <Receipt className="h-5 w-5 text-primary" />
        <h2 className="font-semibold text-foreground">
          Transaction Fees
        </h2>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              Network Fee
            </span>
          </div>
          <span className="font-medium text-foreground">
            {finalNetworkFee.toFixed(6)}{" "}
            {symbol}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              Service Fee
            </span>
          </div>
          <span className="font-medium text-foreground">
            {finalServiceFee.toFixed(6)}{" "}
            {symbol}
          </span>
        </div>

        {platformFee > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                Platform Fee
              </span>
            </div>
            <span className="font-medium text-foreground">
              {platformFee.toFixed(6)}{" "}
              {symbol}
            </span>
          </div>
        )}

        {discount > 0 && (
          <div className="flex items-center justify-between text-green-600 dark:text-green-500">
            <span className="text-muted-foreground">
              Discount
            </span>
            <span className="font-medium">
              -{discount.toFixed(6)}{" "}
              {symbol}
            </span>
          </div>
        )}

        <Separator className="my-2" />

        <div className="flex items-center justify-between">
          <span className="font-semibold text-foreground">
            Total Fees
          </span>
          <span className="text-base font-bold text-foreground">
            {total.toFixed(6)}{" "}
            {symbol}
          </span>
        </div>
      </div>
    </Card>
  );
}