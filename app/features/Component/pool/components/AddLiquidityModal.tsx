"use client";

import { useCallback, useEffect } from "react";
import {
  Plus,
  X,
  Network,
  Droplets,
} from "lucide-react";

import { usePoolStore } from "../stores/pool-store";
import { useLiquidityStore } from "../stores/liquidity-store";

import { useLiquidityQuote } from "../hooks/useLiquidityQuote";
import { useTokenBalances } from "../hooks/useTokenBalances";

import TokenAmountInput from "./TokenAmountInput";
import LiquidityPreview from "./LiquidityPreview";
import SupplyButton from "./SupplyButton";
import TransactionStatusModal from "./TransactionStatusModal";
import Image from "next/image";
import { getChain } from "../utils/chain";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AddLiquidityModal({
  open,
  onClose,
}: Props) {
  /* ==========================================================
      STORES
  ========================================================== */

  const { selectedPool } = usePoolStore();

  const {
    amount0,
    amount1,

    receiptOpen,
    setReceiptOpen,

    setAmount0,
    setAmount1,

    reset,
  } = useLiquidityStore();

  /* ==========================================================
      QUOTE
  ========================================================== */

  useLiquidityQuote();

  /* ==========================================================
      BALANCES
  ========================================================== */

  const { getBalance } = useTokenBalances({
    tokens: selectedPool
      ? [
          selectedPool.token0,
          selectedPool.token1,
        ]
      : [],
  });

  const token0Balance = selectedPool
    ? getBalance(selectedPool.token0.address)
    : {
        raw: 0n,
        formatted: "0",
      };

  const token1Balance = selectedPool
    ? getBalance(selectedPool.token1.address)
    : {
        raw: 0n,
        formatted: "0",
      };

  /* ==========================================================
      CLOSE
  ========================================================== */

  const closeModal = useCallback(() => {
    reset();
    onClose();
  }, [reset, onClose]);

  /* ==========================================================
      ESC
  ========================================================== */

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, closeModal]);

  /* ==========================================================
      NOT OPEN
  ========================================================== */

  if (!open) {
    return null;
  }

  /* ==========================================================
      NO POOL
  ========================================================== */

  if (!selectedPool) {
    return (
      <>
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
          className="
            fixed
            inset-0
            z-[9999]
            flex
            items-center
            justify-center
            bg-black/60
            backdrop-blur-sm
            p-4
          "
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              w-full
              max-w-md
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-6
              sm:p-8
              text-center
              dark:border-white/10
              dark:bg-[#07111f]
            "
          >
            <Droplets
              size={42}
              className="mx-auto text-cyan-500"
            />

            <h2 className="mt-4 text-xl font-bold">
              No Pool Selected
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Please choose a liquidity pool before adding liquidity.
            </p>

            <button
              onClick={closeModal}
              className="
                mt-6
                w-full
                rounded-xl
                bg-cyan-500
                py-3
                font-semibold
                text-white
              "
            >
              Close
            </button>
          </div>
        </div>

        <TransactionStatusModal
          open={receiptOpen}
          onClose={() => setReceiptOpen(false)}
        />
      </>
    );
  }
const pool = selectedPool;
const chain = getChain(pool.chainId);
  /* ==========================================================
      MODAL
  ========================================================== */

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        onClick={closeModal}
        className="
          fixed
          inset-0
          z-[9999]
          flex
          items-center
          justify-center
          bg-black/60
          backdrop-blur-sm
          p-4
        "
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="
            w-full
            max-w-xl
            max-h-[90vh]
            overflow-y-auto
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-4
            sm:p-6
            shadow-2xl
            dark:border-white/10
            dark:bg-[#07111f]
          "
        >
          {/* HEADER */}

          <div className="flex justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Droplets
                  size={24}
                  className="text-cyan-500"
                />

                <h2 className="text-xl sm:text-2xl font-bold">
                  Add Liquidity
                </h2>
              </div>

              <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Supply liquidity and earn trading fees.
              </p>

              <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
                <span
                  className="
                    rounded-full
                    border
                    border-cyan-500/20
                    bg-cyan-500/10
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    text-cyan-500
                  "
                >
                  {selectedPool.token0.symbol}
                  {" / "}
                  {selectedPool.token1.symbol}
                </span>

                <span
                  className="
                    flex
                    items-center
                    gap-1
                    rounded-full
                    border
                    border-slate-300
                    px-3
                    py-1
                    text-xs
                    dark:border-white/10
                  "
                >
  {chain ? (
    <>
      <Image
        src={chain.logo}
        alt={chain.name}
        width={14}
        height={14}
        className="rounded-full"
      />

      <span>{chain.name}</span>
    </>
  ) : (
    <span>Chain {selectedPool.chainId}</span>
  )}
</span>
              </div>
            </div>

            <button
              onClick={closeModal}
              className="
                h-fit
                rounded-full
                p-2
                hover:bg-slate-100
                dark:hover:bg-slate-800
              "
            >
              <X size={20} />
            </button>
          </div>

          {/* INPUT */}

          <div className="relative mt-6 sm:mt-8 flex flex-col gap-3">
            <TokenAmountInput
              symbol={selectedPool.token0.symbol}
              logo={selectedPool.token0.logoURI}
              amount={amount0}
              balance={token0Balance}
              onChange={setAmount0}
              onMax={() => setAmount0(token0Balance.formatted)}
            />

            <div
              className="
                absolute
                left-1/2
                top-1/2
                z-10
                flex
                h-10
                w-10
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                border-4
                border-white
                bg-slate-100
                dark:border-[#07111f]
                dark:bg-slate-800
              "
            >
              <Plus
                size={18}
                className="text-cyan-500"
              />
            </div>

            <TokenAmountInput
              symbol={selectedPool.token1.symbol}
              logo={selectedPool.token1.logoURI}
              amount={amount1}
              balance={token1Balance}
              onChange={setAmount1}
              onMax={() => setAmount1(token1Balance.formatted)}
            />
          </div>

          {/* PREVIEW */}

          <div className="mt-4 sm:mt-6">
            <LiquidityPreview />
          </div>

          {/* ACTION */}

          <div className="mt-4 sm:mt-6">
            <SupplyButton />
          </div>
        </div>
      </div>

      <TransactionStatusModal
        open={receiptOpen}
        onClose={() => setReceiptOpen(false)}
      />
    </>
  );
}