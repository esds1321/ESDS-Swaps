"use client";

import { useMemo } from "react";
import { Orbitron } from "next/font/google";

import {
  Loader2,
  Wallet,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { useConnectModal } from "@rainbow-me/rainbowkit";
import { useSwitchChain } from "wagmi";
import type { Address } from "viem";

import { getRouter } from "../config/router-config";

import { useApproveLiquidity } from "../hooks/useApproveLiquidity";
import { useSupplyLiquidity } from "../hooks/useSupplyLiquidity";
import { useWalletLiquidity } from "../hooks/useWalletLiquidity";

import { useLiquidityStore } from "../stores/liquidity-store";
import { usePoolStore } from "../stores/pool-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000" as Address;

export default function SupplyButton() {
  const { openConnectModal } =
    useConnectModal();

  const { switchChain } =
    useSwitchChain();

  const {
    connected,
    wrongNetwork,
  } = useWalletLiquidity();

  const {
    selectedPool,
  } = usePoolStore();

  const {
    amount0,
    amount1,
    loading,
    status,
  } = useLiquidityStore();

  /* =======================================================
      ROUTER
  ======================================================= */

  const router = useMemo(() => {
    if (!selectedPool) return null;

    return getRouter(
      selectedPool.chainId,
    );
  }, [selectedPool]);

  /* =======================================================
      APPROVAL
  ======================================================= */

  const approve0 =
    useApproveLiquidity({
      token:
        selectedPool?.token0.address ??
        ZERO_ADDRESS,

      spender:
        router?.router ??
        ZERO_ADDRESS,

      decimals:
        selectedPool?.token0.decimals ??
        18,

      amount: amount0,

      isNative:
        selectedPool?.token0.isNative ??
        false,
    });

  const approve1 =
    useApproveLiquidity({
      token:
        selectedPool?.token1.address ??
        ZERO_ADDRESS,

      spender:
        router?.router ??
        ZERO_ADDRESS,

      decimals:
        selectedPool?.token1.decimals ??
        18,

      amount: amount1,

      isNative:
        selectedPool?.token1.isNative ??
        false,
    });

  /* =======================================================
      SUPPLY
  ======================================================= */

  const {
    supply,
    loading: supplyLoading,
  } = useSupplyLiquidity();

  /* =======================================================
      STATES
  ======================================================= */

  const needsApprove0 =
    !!selectedPool &&
    !selectedPool.token0.isNative &&
    !approve0.approved;

  const needsApprove1 =
    !!selectedPool &&
    !selectedPool.token1.isNative &&
    !approve1.approved;

  const inputEmpty =
    !amount0 ||
    !amount1 ||
    Number(amount0) <= 0 ||
    Number(amount1) <= 0;

  const busy =
    loading ||
    approve0.loading ||
    approve1.loading ||
    supplyLoading;

  const disabled =
    !selectedPool ||
    inputEmpty ||
    busy ||
    status === "success";

  /* =======================================================
      CLICK
  ======================================================= */

  async function handleClick() {
    if (!selectedPool) return;

    try {
      if (needsApprove0) {
        await approve0.approve();
        await approve0.refetchAllowance();
        return;
      }

      if (needsApprove1) {
        await approve1.approve();
        await approve1.refetchAllowance();
        return;
      }

      await supply();
    } catch (error) {
      console.error(error);
    }
  }

  /* =======================================================
      CONNECT
  ======================================================= */

  if (!connected) {
    return (
      <button
        type="button"
        onClick={() =>
          openConnectModal?.()
        }
        className={`${orbitron.className}
          flex
          w-full
          items-center
          justify-center
          gap-2
          rounded-2xl
          bg-blue-600
          py-4
          font-semibold
          text-white
          shadow-lg
          shadow-blue-500/20
          transition-colors
          hover:bg-blue-700
          dark:bg-blue-500
          dark:hover:bg-blue-400
        `}
      >
        <Wallet size={18} />
        Connect Wallet
      </button>
    );
  }

  /* =======================================================
      SELECT POOL
  ======================================================= */

  if (!selectedPool) {
    return (
      <button
        type="button"
        disabled
        className={`${orbitron.className}
          w-full
          cursor-not-allowed
          rounded-2xl
          border
          border-slate-200
          bg-slate-100
          py-4
          font-semibold
          text-slate-500
          dark:border-slate-800/60
          dark:bg-[#131823]
          dark:text-slate-400
        `}
      >
        Select Pool
      </button>
    );
  }

  /* =======================================================
      NETWORK
  ======================================================= */

  if (wrongNetwork) {
    return (
      <button
        type="button"
        onClick={() =>
          switchChain?.({
            chainId:
              selectedPool.chainId,
          })
        }
        className={`${orbitron.className}
          w-full
          rounded-2xl
          bg-amber-500
          py-4
          font-semibold
          text-white
          transition-colors
          hover:bg-amber-600
        `}
      >
        Switch Network
      </button>
    );
  }

  /* =======================================================
      LABEL
  ======================================================= */

  let label =
    "Supply Liquidity";

  if (needsApprove0) {
    label = `Approve ${selectedPool.token0.symbol}`;
  } else if (needsApprove1) {
    label = `Approve ${selectedPool.token1.symbol}`;
  } else if (
    status === "approving"
  ) {
    label = "Approving...";
  } else if (
    status === "pending"
  ) {
    label = "Waiting Wallet...";
  } else if (
    status === "confirming"
  ) {
    label = "Confirming...";
  } else if (
    status === "supplying"
  ) {
    label = "Supplying...";
  } else if (
    status === "success"
  ) {
    label = "Liquidity Added";
  } else if (
    status === "failed"
  ) {
    label = "Try Again";
  }

  /* =======================================================
      ICON
  ======================================================= */

  let icon = null;

  if (busy) {
    icon = (
      <Loader2
        size={18}
        className="animate-spin"
      />
    );
  } else if (
    needsApprove0 ||
    needsApprove1
  ) {
    icon = (
      <ShieldCheck size={18} />
    );
  } else if (
    status === "success"
  ) {
    icon = (
      <CheckCircle2 size={18} />
    );
  }

  /* =======================================================
      RENDER
  ======================================================= */

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`${orbitron.className} flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-semibold transition-all ${
        disabled
          ? "cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-800/60 dark:bg-[#131823] dark:text-slate-400"
          : "bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}