"use client";

import { memo, type ReactNode } from "react";
import { Orbitron } from "next/font/google";

import {
  Wallet,
  Droplets,
  Percent,
  Coins,
  TrendingUp,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface PoolPositionProps {
  onAddLiquidity?: () => void;

  onRemoveLiquidity?: () => void;
}

/* ============================================================
   HELPERS
============================================================ */

function formatNumber(
  value?: string | number,
) {
  const number =
    typeof value === "string"
      ? Number(value)
      : (value ?? 0);

  return new Intl.NumberFormat(
    "en-US",
    {
      maximumFractionDigits: 6,
    },
  ).format(number);
}

function formatCurrency(
  value?: string | number,
) {
  const number =
    typeof value === "string"
      ? Number(value)
      : (value ?? 0);

  return new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    },
  ).format(number);
}

/* ============================================================
   COMPONENT
============================================================ */

function PoolPosition({
  onAddLiquidity,
  onRemoveLiquidity,
}: PoolPositionProps) {
  const {
    selectedPool,
    position,
  } = usePoolStore();

  const share = Math.min(
    Number(position?.share ?? 0),
    100,
  );

  /* ========================================================
      NO POOL
  ======================================================== */

  if (!selectedPool) {
    return (
      <div
        className={`${orbitron.className}
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-8
          shadow-sm
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
          dark:shadow-none
        `}
      >
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-500/15">
            <Wallet
              size={30}
              className="text-blue-600 dark:text-blue-400"
            />
          </div>

          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            No Pool Selected
          </h2>

          <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            Select one liquidity pool
            to see your LP position.
          </p>
        </div>
      </div>
    );
  }

  /* ========================================================
      NO POSITION
  ======================================================== */

  if (!position) {
    return (
      <div
        className={`${orbitron.className}
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-6
          shadow-sm
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
          dark:shadow-none
        `}
      >
        <PositionHeader
          token0={
            selectedPool.token0.symbol
          }
          token1={
            selectedPool.token1.symbol
          }
        />

        <div
          className="
            mt-8
            rounded-2xl
            border
            border-dashed
            border-slate-300
            p-8
            text-center
            dark:border-slate-800/60
          "
        >
          <Wallet
            className="mx-auto mb-4 text-blue-600 dark:text-blue-400"
            size={30}
          />

          <h3 className="font-semibold text-slate-900 dark:text-white">
            No Liquidity Found
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            You haven't supplied
            liquidity to this pool.
          </p>

          <button
            type="button"
            onClick={onAddLiquidity}
            className="
              mt-6
              w-full
              rounded-xl
              bg-blue-600
              py-3
              font-semibold
              text-white
              transition-colors
              hover:bg-blue-700
              dark:bg-blue-500
              dark:hover:bg-blue-400
            "
          >
            Add Liquidity
          </button>
        </div>
      </div>
    );
  }

  /* ========================================================
      HAS POSITION
  ======================================================== */

  return (
    <div
      className={`${orbitron.className}
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        transition-colors
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
        dark:shadow-none
      `}
    >
      <PositionHeader
        token0={selectedPool.token0.symbol}
        token1={selectedPool.token1.symbol}
      />

      {/* =========================
          POSITION INFO
      ========================= */}

      <div className="mt-6 space-y-3">
        <Row
          icon={<Droplets size={16} />}
          label="Liquidity"
          value={formatCurrency(
            position.liquidity,
          )}
        />

        <Row
          icon={<Coins size={16} />}
          label="LP Balance"
          value={formatNumber(
            position.lpBalance,
          )}
        />

        <Row
          icon={<Coins size={16} />}
          label={selectedPool.token0.symbol}
          value={formatNumber(
            position.token0Amount,
          )}
        />

        <Row
          icon={<Coins size={16} />}
          label={selectedPool.token1.symbol}
          value={formatNumber(
            position.token1Amount,
          )}
        />

        <Row
          icon={<Percent size={16} />}
          label="Pool Share"
          value={`${share.toFixed(6)}%`}
        />

        <Row
          icon={<TrendingUp size={16} />}
          label="Fees Earned"
          value={formatCurrency(
            position.feesEarned,
          )}
        />
      </div>

      {/* =========================
          SHARE BAR
      ========================= */}

      <div className="mt-8">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Pool Ownership
          </span>

          <span className="font-medium text-slate-900 dark:text-white">
            {share.toFixed(6)}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="
              h-full
              rounded-full
              bg-blue-600
              transition-all
              duration-500
              dark:bg-blue-400
            "
            style={{
              width: `${share}%`,
            }}
          />
        </div>
      </div>

      {/* =========================
          ACTIONS
      ========================= */}

      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={onAddLiquidity}
          className="
            flex-1
            rounded-xl
            bg-blue-600
            py-3
            font-semibold
            text-white
            transition-colors
            hover:bg-blue-700
            dark:bg-blue-500
            dark:hover:bg-blue-400
          "
        >
          Add
        </button>

        <button
          type="button"
          onClick={onRemoveLiquidity}
          className="
            flex-1
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            py-3
            font-semibold
            text-slate-700
            transition-colors
            hover:border-blue-500/40
            hover:bg-blue-50
            hover:text-blue-600
            dark:border-slate-800/60
            dark:bg-[#131823]
            dark:text-white
            dark:hover:border-blue-500/40
            dark:hover:bg-blue-500/15
            dark:hover:text-blue-400
          "
        >
          Remove
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   ROW
============================================================ */

interface RowProps {
  icon: ReactNode;

  label: string;

  value: string;
}

function Row({
  icon,
  label,
  value,
}: RowProps) {
  return (
    <div
      className="
        flex
        items-center
        justify-between
        rounded-xl
        bg-slate-100
        px-4
        py-3
        transition-colors
        dark:bg-[#131823]
      "
    >
      <div className="flex items-center gap-3">
        <div className="text-blue-600 dark:text-blue-400">
          {icon}
        </div>

        <span className="text-sm text-slate-700 dark:text-slate-300">
          {label}
        </span>
      </div>

      <span className="font-semibold text-slate-900 dark:text-white">
        {value}
      </span>
    </div>
  );
}

/* ============================================================
   HEADER
============================================================ */

interface HeaderProps {
  token0: string;

  token1: string;
}

function PositionHeader({
  token0,
  token1,
}: HeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-xl
          bg-blue-50
          dark:bg-blue-500/15
        "
      >
        <Wallet
          size={22}
          className="text-blue-600 dark:text-blue-400"
        />
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Your Position
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {token0} / {token1}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   EXPORT
============================================================ */

export default memo(PoolPosition);