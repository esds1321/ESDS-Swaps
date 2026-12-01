"use client";

import { useEffect, useState } from "react";
import { Orbitron } from "next/font/google";
import { Clock3, Fuel, Route, TrendingDown, LucideIcon } from "lucide-react";
import { useSwapStore } from "@/app/store/swap-store";
import { useTokenStore } from "@/app/store/token-store";

import { formatPercent, formatTokenAmount } from "@/app/utills/format";
import RouteFlow from "./RouteFlow";
import { useNetworkFee } from "@/app/features/Component/hooks/useNetworkFee";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function RoutePreview() {
  const { quote, loading, quoteExpiresAt } = useSwapStore();
  const { toToken } = useTokenStore();
  const { formatted, symbol, loading: feeLoading } = useNetworkFee();

  const [eta, setEta] = useState(0);
  // State untuk mengatur buka-tutup (collapsible)
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    function update() {
      if (!quoteExpiresAt) {
        setEta(0);
        return;
      }

      const remaining = Math.max(
        Math.ceil((quoteExpiresAt - Date.now()) / 1000),
        0
      );

      setEta(remaining);
    }

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [quoteExpiresAt]);

  const hasQuote = Boolean(quote?.calldata);

  if (loading) {
    return (
      <div
        className={`
          ${orbitron.className}
          rounded-xl
          border
          border-slate-200 dark:border-slate-800/60
          bg-white dark:bg-black/20
          p-3.5
          animate-pulse
          transition-colors
        `}
      >
        <div className="h-3.5 w-32 rounded bg-slate-200 dark:bg-slate-700/50" />
        <div className="mt-4 space-y-2.5">
          <div className="h-2.5 rounded bg-slate-100 dark:bg-slate-800/50" />
          <div className="h-2.5 rounded bg-slate-100 dark:bg-slate-800/50" />
          <div className="h-2.5 rounded bg-slate-100 dark:bg-slate-800/50" />
        </div>
      </div>
    );
  }

  if (!hasQuote) {
    return null;
  }

  const destSymbol = toToken?.symbol ? ` ${toToken.symbol}` : "";

  return (
    <div
      className={`
        ${orbitron.className}
        overflow-hidden
        rounded-xl
        border
        border-slate-200 dark:border-slate-800/60
        bg-white dark:bg-black/20
        transition-all
        duration-300
      `}
    >
      {/* Header (Bisa Diklik untuk Toggle) */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="
          flex
          items-center
          justify-between
          border-b
          border-slate-200 dark:border-slate-800/60
          px-3.5
          py-2.5
          cursor-pointer
          select-none
          hover:bg-slate-50 dark:hover:bg-black/40
          transition-colors
        "
      >
        <div>
          <p className="text-xs font-semibold flex items-center gap-1.5 text-slate-900 dark:text-slate-100 transition-colors">
            Route Overview 
            <span className="text-[9px] text-slate-400 dark:text-slate-500 transition-transform duration-200">
              {isExpanded ? "▲" : "▼"}
            </span>
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 transition-colors">
            Transaction Details
          </p>
        </div>

        <Route size={16} className="text-blue-500 dark:text-blue-400 transition-colors" />
      </div>

      {/* Konten Kontainer: Hanya muncul jika isExpanded bernilai true */}
      {isExpanded && (
        <div className="animate-[fadeIn_0.2s_ease-out]">
          {/* Body */}
          <div className="space-y-1.5 p-3 w-full overflow-hidden">
            {/* RouteFlow container */}
            <div 
              className="
                w-full 
                overflow-x-auto 
                pb-2 
                [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden
              "
            >
              <div className="min-w-max flex justify-center py-1">
                <RouteFlow
                  from={quote.bridge !== "-" ? quote.bridge : "Source"}
                  route={
                    Array.isArray(quote.route)
                      ? quote.route
                      : quote.route
                      ? [quote.route]
                      : undefined
                  }
                  to={quote.dex !== "-" ? quote.dex : "Destination"}
                />
              </div>
            </div>

            <Row
              icon={Clock3}
              label="ETA"
              value={eta > 0 ? `${eta}s` : "Refreshing..."}
            />

            <Row
              icon={Fuel}
              label="Network Fee"
              value={feeLoading ? "Calculating..." : `${formatted} ${symbol}`}
            />

            <Row
              icon={TrendingDown}
              label="Price Impact"
              value={formatPercent(quote.priceImpact)}
              danger={Number(String(quote.priceImpact).replace("%", "")) > 3}
            />
          </div>

          {/* Footer */}
          <div
            className="
              space-y-1.5
              border-t
              border-slate-200 dark:border-slate-800/60
              bg-slate-50/50 dark:bg-black/40
              px-3.5
              py-2.5
              transition-colors
            "
          >
            <FooterRow
              label="Minimum Received"
              value={`${formatTokenAmount(quote.minimumReceived)}${destSymbol}`}
            />

            <FooterRow
              label="You Receive"
              value={`${formatTokenAmount(quote.amountOut)}${destSymbol}`}
              highlight
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

interface RowProps {
  icon: LucideIcon;
  label: string;
  value: string;
  danger?: boolean;
}

function Row({ icon: Icon, label, value, danger = false }: RowProps) {
  return (
    <div className="flex items-center justify-between py-1 w-full">
      <div className="flex items-center gap-2 min-w-0 pr-2">
        <div
          className="
            flex
            h-7 w-7
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-blue-50 dark:bg-blue-500/10
            text-blue-600 dark:text-blue-400
            transition-colors
          "
        >
          <Icon size={14} />
        </div>
        <span className="text-[11px] md:text-xs text-slate-500 dark:text-slate-400 truncate transition-colors">
          {label}
        </span>
      </div>

      <span
        className={`text-[11px] md:text-xs font-semibold text-right truncate pl-2 transition-colors ${
          danger ? "text-red-600 dark:text-red-400" : "text-slate-900 dark:text-slate-100"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

interface FooterRowProps {
  label: string;
  value: string;
  highlight?: boolean;
}

function FooterRow({ label, value, highlight = false }: FooterRowProps) {
  return (
    <div className="flex items-center justify-between py-0.5 w-full">
      <span className="text-[11px] md:text-xs text-slate-500 dark:text-slate-400 min-w-0 pr-2 truncate transition-colors">
        {label}
      </span>

      <span
        className={`text-[11px] md:text-xs font-semibold text-right truncate pl-2 transition-colors ${
          highlight ? "text-blue-600 dark:text-blue-400" : "text-slate-900 dark:text-slate-100"
        }`}
      >
        {value}
      </span>
    </div>
  );
}