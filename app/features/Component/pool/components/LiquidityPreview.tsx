"use client";

import { type ReactNode, useState } from "react";
import { Orbitron } from "next/font/google";

import {
  Coins,
  Percent,
  Shield,
  Fuel,
  ArrowLeftRight,
  Wallet,
  Activity,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { useLiquidityPreview } from "../hooks/useLiquidityPreview";

const orbitron = Orbitron({
  subsets: ["latin"],
});

function formatUsd(value?: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value ?? 0);
}

function formatNumber(value?: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 6,
  }).format(value ?? 0);
}

export default function LiquidityPreview() {
  const [isExpanded, setIsExpanded] = useState(false);

  // ✅ SELURUH DATA DAN LOGIKA BERASAL DARI HOOK TUNGGAL
  const preview = useLiquidityPreview();

  // ✅ MENGGUNAKAN DATA MATANG (Tanpa Parsing String)
  const liveTVL = preview.realtime?.tvlUsd ?? preview.tvlValue ?? 0;

  // ✅ PENGAMAN NUMBER (Agar .toFixed() tidak error)
  const liveAPR = Number(preview.realtime?.totalApr ?? preview.apr ?? 0);
  const liveVolume = Number(preview.realtime?.volume24h ?? preview.volume24h ?? 0);

  const liveReserve0 = preview.realtime?.reserve0Formatted ?? preview.reserve0Value ?? 0;
  const liveReserve1 = preview.realtime?.reserve1Formatted ?? preview.reserve1Value ?? 0;

  return (
    <div
      className={`${orbitron.className}
        rounded-2xl
        md:rounded-3xl
        border
        border-slate-200
        dark:border-slate-800/60
        bg-slate-50
        dark:bg-[#0b0e14]
        p-4
        md:p-5
        backdrop-blur-xl
        transition-all
        duration-300
      `}
    >
      {/* ===================================================== */}
      {/* HEADER (CLICKABLE / COLLAPSIBLE) */}
      {/* ===================================================== */}

      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex cursor-pointer select-none items-center justify-between group"
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-blue-50
              dark:bg-blue-500/15
              transition-colors
              group-hover:bg-blue-100
              dark:group-hover:bg-blue-500/25
            "
          >
            <Coins size={18} className="text-blue-600 dark:text-blue-400" />
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
              Liquidity Preview
            </h3>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Estimated liquidity position
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {preview.realtime && (
            <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1">
              <Activity size={12} className="text-green-500" />
              <span className="text-xs font-medium text-green-500">Live</span>
            </div>
          )}

          <div className="text-slate-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
      </div>

      {/* ===================================================== */}
      {/* COLLAPSIBLE CONTENT AREA DENGAN SCROLL */}
      {/* ===================================================== */}
      {isExpanded && (
        <div
          className="
            mt-4
            max-h-[280px]
            animate-[fadeIn_0.2s_ease-out]
            overflow-y-auto
            pb-2
            [scrollbar-width:none]
            [-ms-overflow-style:none]
            [&::-webkit-scrollbar]:hidden
            md:max-h-[320px]
          "
        >
          {/* --- LOADING --- */}
          {preview.loading && (
            <div className="py-8 text-center">
              <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-blue-600 border-t-transparent dark:border-blue-400" />
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Calculating liquidity...
              </p>
            </div>
          )}

          {/* --- EMPTY --- */}
          {!preview.loading && !preview.hasInput && (
            <div className="rounded-2xl border border-dashed border-slate-300 py-8 text-center dark:border-slate-800/60">
              <Wallet size={26} className="mx-auto mb-3 text-slate-400" />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Enter token amounts to preview your LP position.
              </p>
            </div>
          )}

          {/* --- CONTENT --- */}
          {!preview.loading && preview.hasInput && (
            <>
              <div className="space-y-2">
                <PreviewRow
                  icon={<ArrowLeftRight size={14} />}
                  label="Pool Price"
                  value={preview.poolPrice}
                />
                <PreviewRow
                  icon={<Coins size={14} />}
                  label="Expected LP"
                  value={preview.expectedLP || "0"}
                  highlight
                />
                <PreviewRow
                  icon={<Shield size={14} />}
                  label="Minimum LP"
                  value={preview.minimumLP || "0"}
                />
                <PreviewRow
                  icon={<Percent size={14} />}
                  label="Pool Share"
                  value={preview.poolShare || "0%"}
                />
                <PreviewRow
                  icon={<Percent size={14} />}
                  label="Price Impact"
                  value={preview.priceImpact || "-"}
                />
                <PreviewRow
                  icon={<Fuel size={14} />}
                  label="Network Fee"
                  value={preview.networkFee || "-"}
                />
              </div>

              {/* LIVE POOL DATA */}
              <div className="mt-5 rounded-2xl border border-blue-500/20 bg-blue-50 p-4 dark:bg-blue-500/10">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Live Pool Data
                </h4>
                <div className="space-y-2">
                  <PreviewRow
                    icon={<Coins size={14} />}
                    label="TVL"
                    value={formatUsd(liveTVL)}
                  />
                  <PreviewRow
                    icon={<Activity size={14} />}
                    label="24H Volume"
                    value={formatUsd(liveVolume)}
                  />
                  <PreviewRow
                    icon={<Percent size={14} />}
                    label="APR"
                    value={`${liveAPR.toFixed(2)}%`}
                    highlight
                  />
                  <PreviewRow
                    icon={<Coins size={14} />}
                    label={preview.token0?.symbol ?? "Reserve 0"}
                    value={formatNumber(liveReserve0)}
                  />
                  <PreviewRow
                    icon={<Coins size={14} />}
                    label={preview.token1?.symbol ?? "Reserve 1"}
                    value={formatNumber(liveReserve1)}
                  />
                </div>
              </div>

              {/* DEPOSIT SUMMARY */}
              <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800/60">
                <h4 className="mb-3 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  Deposit Summary
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {preview.token0?.symbol ?? "Token 0"}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {preview.amount0 || "0"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {preview.token1?.symbol ?? "Token 1"}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {preview.amount1 || "0"}
                    </span>
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div
                className="
                  mt-5
                  rounded-xl
                  border
                  border-blue-500/20
                  bg-blue-50
                  p-3
                  dark:bg-blue-500/10
                "
              >
                <p className="text-xs leading-5 text-slate-600 dark:text-slate-300">
                  LP tokens, pool share, APR, TVL, reserves and network fee are
                  estimated values. Live pool statistics automatically update when
                  new blockchain data is available.
                </p>
                {preview.realtime && (
                  <div className="mt-3 flex items-center justify-between border-t border-blue-500/20 pt-3 text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400">
                      Realtime Pool Sync
                    </span>
                    <span className="font-medium text-green-500">
                      ● Connected
                    </span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================================
   PREVIEW ROW
========================================================== */

interface PreviewRowProps {
  icon: ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}

function PreviewRow({
  icon,
  label,
  value,
  highlight = false,
}: PreviewRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg py-1">
      <div className="flex items-center gap-2">
        <span className="text-blue-600 dark:text-blue-400">{icon}</span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {label}
        </span>
      </div>
      <span
        className={`font-semibold ${
          highlight
            ? "text-blue-600 dark:text-blue-400"
            : "text-slate-900 dark:text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}