"use client";

import { useCallback, useEffect, useState } from "react";
import { useAccount, useSwitchChain } from "wagmi";
import Link from "next/link";
import AmountInput from "./AmountInput";
import AssetSelector from "./AssetSelector";
import RoutePreview from "./RoutePreview";
import SwapAction from "./SwapAction";

import PriceImpactWarning from "./PriceImpactWarning";
import HistoryModal from "./settingmodal/HistoryModal";
import SwapSettings from "./SwapSettings";
import HistoryButton from "./HistoryButton";
import TokenModal from "@/app/features/Component/Swaps/TokenModal/TokenModal";

import { useQuote } from "@/app/features/Component/hooks/useQuote";
import { useTokenSync } from "@/app/features/Component/hooks/useTokenSync";
import { useTransaction } from "@/app/features/Component/hooks/useTransaction";
import { useTokenBalance } from "@/app/features/Component/hooks/useTokenBalance";
import { useTokenPrice } from "@/app/features/Component/hooks/useTokenPrice";

import { useChainStore } from "@/app/store/chain-store";
import { useTokenStore } from "@/app/store/token-store";
import { useSwapStore } from "@/app/store/swap-store";
import { usePriceStore } from "@/app/store/price-store";
import { ChainInfo } from "@/app/types/chain";
import { CHAINS } from "@/app/configs/chains";

import { ArrowDown, Settings } from "lucide-react";

export default function SwapCard() {
  useTokenSync();
  useQuote();
  useTokenPrice();
  useTransaction();

  const { isConnected } = useAccount();
  const [openSettings, setOpenSettings] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [fromModalOpen, setFromModalOpen] = useState(false);
  const [toModalOpen, setToModalOpen] = useState(false);

  const { switchChainAsync } = useSwitchChain();

  const {
    fromChain,
    toChain,
    setFromChain,
    setToChain,
    swapChains,
  } = useChainStore();

  const {
    fromToken,
    toToken,
    fromAmount,
    toAmount,
    setFromAmount,
    setFromToken,
    setToToken,
    swapTokens,
  } = useTokenStore();

  const { quote, setValid, resetQuote } = useSwapStore();

  const { balance: fromBalance } = useTokenBalance(fromToken);
  const { balance: toBalance } = useTokenBalance(toToken);

  const { getPrice } = usePriceStore();

  const fromPrice = fromToken ? getPrice(fromChain.id, fromToken.address) : 0;
  const toPrice = toToken ? getPrice(toChain.id, toToken.address) : 0;

  const fromUsdValue = Number(fromAmount || 0) * fromPrice;
  const toUsdValue = Number(toAmount || 0) * toPrice;

  /**
   * Reset quote ketika pair berubah
   */
  useEffect(() => {
    resetQuote();
  }, [fromChain.id, toChain.id, fromToken?.address, toToken?.address, resetQuote]);

  /**
   * Validasi input
   */
  useEffect(() => {
    setValid(
      Boolean(fromAmount && Number(fromAmount) > 0 && quote?.calldata)
    );
  }, [fromAmount, quote?.calldata, setValid]);

  /**
   * Ganti network
   */
  const handleFromChainChange = useCallback(
    async (chain: ChainInfo) => {
      setFromChain(chain);

      if (!isConnected || chain.id === fromChain.id) {
        return;
      }

      try {
        await switchChainAsync({ chainId: chain.id });
      } catch (error) {
        console.error("Switch network failed:", error);
      }
    },
    [fromChain.id, isConnected, setFromChain, switchChainAsync]
  );

  const handleToChainChange = useCallback(
    (chain: ChainInfo) => {
      setToChain(chain);
    },
    [setToChain]
  );

  /**
   * Tukar arah swap
   */
  const handleDirection = useCallback(() => {
    swapChains();
    swapTokens();
  }, [swapChains, swapTokens]);

  return (
    <div
      className="
        mx-auto
        w-full
        md:max-w-[460px]
        rounded-none md:rounded-[28px]
        border-0 md:border
        border-slate-200 dark:border-slate-800/60
        bg-white/90 dark:bg-[#0b0e14]/90
        p-4 md:p-5
        shadow-none md:shadow-2xl dark:md:shadow-[0_20px_60px_rgba(0,0,0,.5)]
        backdrop-blur-xl
        min-h-screen md:min-h-fit
        transition-colors
        duration-300
      "
    >
      {/* HEADER */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
            Cross-chain
          </h2>

          <div className="mt-1.5">
            <Link
              href="https://delora.build"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                border
                border-slate-200 dark:border-blue-500/20
                bg-slate-50 dark:bg-blue-500/5
                px-2.5
                py-1
                transition-all
                duration-200
                hover:border-slate-300 dark:hover:border-blue-400/50
                hover:bg-slate-100 dark:hover:bg-blue-500/10
                hover:scale-105
              "
            >
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Powered by
              </span>

              <img
                src="/logo/DeloraLogo.svg"
                alt="Delora"
                className="h-4 w-auto object-contain dark:brightness-100 brightness-0"
              />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <HistoryButton onClick={() => setHistoryOpen(true)} />

          <button
            type="button"
            onClick={() => setOpenSettings(true)}
            className="
              flex
              h-9 w-9
              items-center
              justify-center
              rounded-xl
              border
              border-slate-200 dark:border-slate-800/60
              bg-slate-50 dark:bg-[#131823]
              text-slate-600 dark:text-slate-400
              transition-all
              hover:border-slate-300 dark:hover:border-slate-700
              hover:bg-slate-100 dark:hover:bg-[#1a2130]
              hover:text-slate-900 dark:hover:text-slate-200
            "
          >
            <Settings size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        {/* FROM */}
        <div
          className="
            rounded-[20px] md:rounded-2xl
            border
            border-slate-200 dark:border-slate-800/60
            bg-slate-50 dark:bg-[#131823]/60
            p-4
            transition-colors
            duration-300
          "
        >
          <div
            className="
              mb-3
              text-[10px] md:text-[11px]
              font-semibold
              uppercase
              tracking-widest
              text-slate-500 dark:text-slate-400
            "
          >
            From
          </div>

          <div className="mb-3">
            <AssetSelector
              chain={fromChain}
              token={fromToken}
              onClick={() => setFromModalOpen(true)}
            />
          </div>

          <AmountInput
            value={fromAmount}
            balance={fromBalance}
            token={fromToken}
            usdValue={fromUsdValue}
            onChange={setFromAmount}
          />
        </div>

        {/* SWITCH BUTTON */}
        <div className="relative flex justify-center -my-3 z-10">
          <button
            type="button"
            onClick={handleDirection}
            className="
              group
              flex
              h-10 w-10
              items-center
              justify-center
              rounded-xl
              border
              border-slate-200 dark:border-slate-700/80
              bg-white dark:bg-[#1a2130]
              shadow-sm
              transition-all
              duration-300
              hover:scale-105
              hover:border-slate-300 dark:hover:border-blue-500/50
              hover:bg-slate-50 dark:hover:bg-[#20293a]
            "
          >
            <ArrowDown size={18} className="text-slate-500 dark:text-slate-400 group-hover:rotate-180 group-hover:text-slate-900 dark:group-hover:text-blue-400 transition-all duration-300" />
          </button>
        </div>

        {/* TO */}
        <div
          className="
            rounded-[20px] md:rounded-2xl
            border
            border-slate-200 dark:border-slate-800/60
            bg-slate-50 dark:bg-[#131823]/60
            p-4
            transition-colors
            duration-300
          "
        >
          <div
            className="
              mb-3
              text-[10px] md:text-[11px]
              font-semibold
              uppercase
              tracking-widest
              text-slate-500 dark:text-slate-400
            "
          >
            To
          </div>

          <div className="mb-3">
            <AssetSelector
              chain={toChain}
              token={toToken}
              onClick={() => setToModalOpen(true)}
            />
          </div>

          <AmountInput
            value={toAmount}
            balance={toBalance}
            token={toToken}
            usdValue={toUsdValue}
            onChange={() => {}}
            readOnly
          />
        </div>
      </div>

      {/* INFO */}
      <div
        className="
          mt-3
          space-y-3
          rounded-[20px] md:rounded-2xl
          border
          border-slate-200 dark:border-slate-800/60
          bg-slate-50 dark:bg-[#131823]/60
          p-4
          transition-colors
          duration-300
        "
      >
        <RoutePreview />
        <PriceImpactWarning />
      </div>

      {/* ACTION */}
      <div className="mt-4">
        <SwapAction />
      </div>

      {/* MODALS */}
      <SwapSettings
        open={openSettings}
        onClose={() => setOpenSettings(false)}
      />

      <HistoryModal
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
      />

      <TokenModal
        open={fromModalOpen}
        onClose={() => setFromModalOpen(false)}
        initialChainId={fromChain.id}
        onSelect={(token: any, chainId) => {
          const chain = CHAINS.find((c) => c.id === chainId);

          if (!chain) return;

          handleFromChainChange(chain);
          setFromToken(token);
        }}
      />
      
      <TokenModal
        open={toModalOpen}
        onClose={() => setToModalOpen(false)}
        initialChainId={toChain.id}
        onSelect={(token: any, chainId) => {
          const chain = CHAINS.find((c) => c.id === chainId);

          if (!chain) return;

          setToChain(chain);
          setToToken(token);
        }}
      />
    </div>
  );
}