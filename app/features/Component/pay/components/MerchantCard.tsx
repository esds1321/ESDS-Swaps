"use client";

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

interface MerchantCardProps {
  merchant: Merchant;
}

export default function MerchantCard({
  merchant,
}: MerchantCardProps) {
  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-start gap-4">
        {/* Logo */}

        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border bg-muted">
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

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">
              {merchant.name}
            </h2>

            {merchant.verified && (
              <Badge
                variant="secondary"
                className="gap-1"
              >
                <BadgeCheck className="h-4 w-4 text-green-500" />
                Verified
              </Badge>
            )}
          </div>

          <p className="mt-1 text-xs text-muted-foreground">
            Merchant ID
          </p>

          <p className="font-medium">
            {merchant.id}
          </p>
        </div>

        <Badge
          variant={
            merchant.online
              ? "default"
              : "secondary"
          }
          className="gap-1"
        >
          <Circle
            className={`h-2 w-2 fill-current ${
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
        <div className="flex items-center gap-2 text-sm">
          <Store className="h-4 w-4 text-muted-foreground" />

          <span>{merchant.category}</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />

          <span>{merchant.location}</span>
        </div>

        {merchant.website && (
          <div className="flex items-center gap-2 text-sm">
            <Globe className="h-4 w-4 text-muted-foreground" />

            <a
              href={merchant.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {merchant.website}
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}