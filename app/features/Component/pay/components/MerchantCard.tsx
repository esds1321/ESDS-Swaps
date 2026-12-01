"use client";

import { Orbitron } from "next/font/google";
import {
  BadgeCheck,
  Circle,
  Globe,
  MapPin,
  Store,
} from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";
import { Badge } from "@/app/features/Component/Swaps/ui/badge";

import type { Merchant } from "../types/merchant";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface MerchantCardProps {
  merchant: Merchant;
}

export default function MerchantCard({
  merchant,
}: MerchantCardProps) {
  return (
    <Card
      className={`
        ${orbitron.className}
        rounded-2xl p-5
      `}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Logo */}
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted">
          {merchant.logo ? (
            <img
              src={merchant.logo}
              alt={merchant.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <Store className="h-8 w-8 text-muted-foreground" />
          )}
        </div>

        {/* Merchant */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-base font-bold tracking-wide sm:text-lg">
              {merchant.name}
            </h2>

            {merchant.verified && (
              <Badge
                variant="secondary"
                className={`${orbitron.className} gap-1 text-[10px] font-semibold tracking-wider`}
              >
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-green-500" />
                Verified
              </Badge>
            )}
          </div>

          <p className="mt-1 text-[11px] font-medium tracking-wider text-muted-foreground">
            Merchant ID
          </p>

          <p className="truncate text-xs font-semibold tracking-wide sm:text-sm">
            {merchant.id}
          </p>
        </div>

        <Badge
          variant={
            merchant.online
              ? "default"
              : "secondary"
          }
          className={`${orbitron.className} shrink-0 gap-1 text-[10px] font-bold tracking-wider`}
        >
          <Circle
            className={`h-2 w-2 shrink-0 fill-current ${
              merchant.online
                ? "text-green-500"
                : "text-gray-400"
            }`}
          />

          {merchant.online
            ? "Online"
            : "Offline"}
        </Badge>
      </div>

      <div className="mt-5 grid gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <Store className="h-4 w-4 shrink-0 text-muted-foreground" />

          <span className="truncate font-medium tracking-wide">
            {merchant.category}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />

          <span className="truncate font-medium tracking-wide">
            {merchant.location}
          </span>
        </div>

        {merchant.website && (
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Globe className="h-4 w-4 shrink-0 text-muted-foreground" />

            <a
              href={merchant.website}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate font-medium tracking-wide text-primary hover:underline"
            >
              {merchant.website}
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}