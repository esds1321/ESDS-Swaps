"use client";

import { useCallback, useEffect } from "react";
import { Orbitron } from "next/font/google";
import {
  Plus,
  X,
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

const orbitron = Orbitron({
  subsets: ["latin"],
});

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
          className={`${orbitron.className}
            fixed
            inset-0
            z-[9999]
            flex
            items-center
            justify-center
            bg-black/60
            p-4
            backdrop-blur-sm
          `}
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
              text-center
              dark:border-slate-800/60
              dark:bg-[#0b0e14]
              sm:p-8
            "
          >
            <Droplets
              size={42}
              className="mx-auto text-blue-600 dark:text-blue-400"
            />

            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              No Pool Selected
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Please choose a liquidity pool before adding liquidity.
            </p>

            <button
              onClick={closeModal}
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
        className={`${orbitron.className}
          fixed
          inset-0
          z-[9999]
          flex
          items-center
          justify-center
          bg-black/60
          p-4
          backdrop-blur-sm
        `}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="
            max-h-[90vh]
            w-full
            max-w-xl
            overflow-y-auto
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-4
            shadow-2xl
            dark:border-slate-800/60
            dark:bg-[#0b0e14]
            sm:p-6
          "
        >
          {/* HEADER */}

          <div className="flex justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Droplets
                  size={24}
                  className="text-blue-600 dark:text-blue-400"
                />

                <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  Add Liquidity
                </h2>
              </div>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:mt-2 sm:text-sm">
                Supply liquidity and earn trading fees.
              </p>

              <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
                <span
                  className="
                    rounded-full
                    border
                    border-blue-500/20
                    bg-blue-50
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    text-blue-600
                    dark:bg-blue-500/15
                    dark:text-blue-400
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
                    border-slate-200
                    bg-slate-50
                    px-3
                    py-1
                    text-xs
                    text-slate-700
                    dark:border-slate-800/60
                    dark:bg-[#131823]
                    dark:text-slate-300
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
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                p-2
                text-slate-500
                transition-colors
                hover:bg-slate-100
                hover:text-slate-900
                dark:border-slate-800/60
                dark:bg-[#131823]
                dark:text-slate-400
                dark:hover:bg-[#1a2130]
                dark:hover:text-white
              "
            >
              <X size={20} />
            </button>
          </div>

          {/* INPUT */}

          <div className="relative mt-6 flex flex-col gap-3 sm:mt-8">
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
                bg-blue-50
                dark:border-[#0b0e14]
                dark:bg-blue-500/15
              "
            >
              <Plus
                size={18}
                className="text-blue-600 dark:text-blue-400"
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