"use client";

import { Orbitron } from "next/font/google";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Loader2,
  XCircle,
} from "lucide-react";

import { Badge } from "@/app/features/Component/Swaps/ui/badge";

import type {
  PaymentStatus as PaymentStatusType,
} from "../types/payment";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface PaymentStatusProps {
  status: PaymentStatusType;

  showIcon?: boolean;

  className?: string;
}

export default function PaymentStatus({
  status,
  showIcon = true,
  className = "",
}: PaymentStatusProps) {
  const config = {
    idle: {
      label: "Idle",
      icon: Clock3,
      className:
        "bg-muted text-muted-foreground border-border",
    },

    pending: {
      label: "Pending",
      icon: Clock3,
      className:
        "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    },

    confirming: {
      label: "Confirming",
      icon: Loader2,
      className:
        "bg-blue-500/10 text-blue-600 border-blue-500/20",
    },

    success: {
      label: "Success",
      icon: CheckCircle2,
      className:
        "bg-green-500/10 text-green-600 border-green-500/20",
    },

    failed: {
      label: "Failed",
      icon: XCircle,
      className:
        "bg-red-500/10 text-red-600 border-red-500/20",
    },

    cancelled: {
      label: "Cancelled",
      icon: AlertTriangle,
      className:
        "bg-gray-500/10 text-gray-600 border-gray-500/20",
    },
  } satisfies Record<
    PaymentStatusType,
    {
      label: string;
      icon: React.ComponentType<{
        className?: string;
      }>;
      className: string;
    }
  >;

  const current =
    config[status];

  const Icon =
    current.icon;

  return (
    <Badge
      variant="outline"
      className={`${orbitron.className} ${current.className} ${className}`}
    >
      {showIcon && (
        <Icon
          className={`mr-1 h-4 w-4 ${
            status ===
            "confirming"
              ? "animate-spin"
              : ""
          }`}
        />
      )}

      {current.label}
    </Badge>
  );
}