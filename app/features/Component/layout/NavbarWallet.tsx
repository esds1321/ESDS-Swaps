"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { Orbitron } from "next/font/google";

import {
  Copy,
  Check,
  ExternalLink,
  LogOut,
  ChevronDown,
} from "lucide-react";

import {
  useAccount,
  useDisconnect,
} from "wagmi";

import { getChainIcon } from "@/app/utills/ChainsLogo";
import { getExplorerUrl } from "@/app/configs/chains";

import ConnectWalletButton from "@/app/features/Component/Swaps/WalletButton";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export default function NavbarWallet() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const previousAddressRef = useRef<string | undefined>(undefined);

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const { address, chain, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  // --------------------------------------------------
  // SYNC WALLET ADDRESS CHANGE
  // --------------------------------------------------

  useEffect(() => {
    const normalized = address?.toLowerCase();

    if (
      isConnected &&
      normalized &&
      previousAddressRef.current &&
      previousAddressRef.current !== normalized
    ) {
      setOpen(false);
      setCopied(false);

      window.dispatchEvent(
        new CustomEvent("esds:wallet-changed", {
          detail: {
            address,
          },
        })
      );

      window.dispatchEvent(
        new CustomEvent("esds:rewards-auth-changed", {
          detail: {
            authenticated: false,
            address,
          },
        })
      );
    }

    previousAddressRef.current = isConnected ? normalized : undefined;
  }, [address, isConnected]);

  // --------------------------------------------------
  // DROPDOWN (POINTER & ESCAPE SAFE FOR MOBILE)
  // --------------------------------------------------

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // --------------------------------------------------
  // COPY STATE
  // --------------------------------------------------

  useEffect(() => {
    if (!open) {
      setCopied(false);
    }
  }, [open]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // --------------------------------------------------
  // WALLET ACTIONS
  // --------------------------------------------------

  async function copyAddress() {
    if (!address) return;

    try {
      await navigator.clipboard.writeText(address);

      setCopied(true);

      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }

      copyTimerRef.current = setTimeout(() => {
        setOpen(false);
        setCopied(false);
      }, 1200);
    } catch (error) {
      console.error("Copy address failed:", error);
    }
  }

  function openExplorer() {
    if (!chain || !address) return;

    window.open(
      `${getExplorerUrl(chain.id)}/address/${address}`,
      "_blank",
      "noopener,noreferrer"
    );

    setOpen(false);
  }

  function handleDisconnect() {
    setOpen(false);
    setCopied(false);

    window.dispatchEvent(
      new CustomEvent("esds:wallet-disconnected", {
        detail: {
          address,
        },
      })
    );

    window.dispatchEvent(
      new CustomEvent("esds:rewards-auth-changed", {
        detail: {
          authenticated: false,
          address: null,
        },
      })
    );

    disconnect();
  }

  // --------------------------------------------------
  // WALLET NOT CONNECTED
  // --------------------------------------------------

  if (!isConnected || !address) {
    return (
      <div className={`${orbitron.className} relative z-50 shrink-0`}>
        <ConnectWalletButton />
      </div>
    );
  }

  const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;

  // --------------------------------------------------
  // CONNECTED WALLET
  // --------------------------------------------------

  return (
    <div ref={wrapperRef} className={`${orbitron.className} relative z-50 shrink-0`}>
      {/* WALLET BUTTON */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Wallet menu"
        className="
          flex touch-manipulation select-none items-center gap-2 sm:gap-2.5
          rounded-xl border
          border-slate-200 dark:border-slate-800/60
          bg-slate-50 dark:bg-[#131823]
          px-2.5 sm:px-3.5 py-2
          text-slate-900 dark:text-white
          transition-all duration-200
          active:scale-[0.98]
          active:bg-slate-100
          dark:active:bg-[#1a2130]
          sm:hover:border-blue-500/40
          sm:hover:bg-slate-100
          sm:dark:hover:bg-[#1a2130]
        "
      >
        {chain && (
          <Image
            src={getChainIcon(chain.id)}
            alt={chain.name}
            width={20}
            height={20}
            className="shrink-0 rounded-full"
          />
        )}

        <span className="text-xs font-semibold tracking-wider">
          {shortAddress}
        </span>

        <ChevronDown
          size={15}
          className={`shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div
          className="
            absolute right-0 mt-3
            w-[260px] sm:w-64
            overflow-hidden rounded-2xl border
            border-slate-200 dark:border-slate-800/60
            bg-white dark:bg-[#131823]
            shadow-xl
          "
        >
          {/* WALLET INFORMATION */}
          <div className="border-b border-slate-200 p-4 dark:border-slate-800/60">
            <div className="flex items-center gap-3">
              {chain && (
                <div
                  className="
                    flex h-9 w-9 shrink-0 items-center justify-center
                    rounded-xl border
                    border-slate-200 bg-slate-50
                    dark:border-slate-800/60 dark:bg-[#0b0e14]
                  "
                >
                  <Image
                    src={getChainIcon(chain.id)}
                    alt={chain.name}
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                </div>
              )}

              <div className="min-w-0">
                <p className="truncate text-xs font-bold tracking-wide text-slate-900 dark:text-white">
                  {chain?.name || "Connected Wallet"}
                </p>

                <p className="mt-1 truncate text-[11px] font-medium tracking-wider text-slate-500 dark:text-slate-400">
                  {shortAddress}
                </p>
              </div>
            </div>
          </div>

          {/* COPY ADDRESS */}
          <MenuButton
            onClick={copyAddress}
            icon={
              copied ? (
                <Check size={16} className="shrink-0 text-green-500" />
              ) : (
                <Copy size={16} className="shrink-0" />
              )
            }
            label={copied ? "Copied!" : "Copy Address"}
            className={
              copied
                ? "text-green-600 dark:text-green-400"
                : ""
            }
          />

          {/* EXPLORER */}
          <MenuButton
            onClick={openExplorer}
            icon={<ExternalLink size={16} className="shrink-0" />}
            label="View Explorer"
          />

          {/* DISCONNECT */}
          <button
            type="button"
            onClick={handleDisconnect}
            className="
              flex w-full touch-manipulation items-center gap-3
              border-t border-slate-200
              px-4 py-3
              text-xs font-semibold tracking-wide
              text-red-600
              transition-colors
              active:bg-red-500/10
              dark:border-slate-800/60
              dark:text-red-400
              sm:hover:bg-red-500/5
              sm:dark:hover:bg-red-500/10
            "
          >
            <LogOut size={16} className="shrink-0" />
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// MENU BUTTON
// --------------------------------------------------

function MenuButton({
  onClick,
  icon,
  label,
  className = "",
}: {
  onClick: () => void;
  icon: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex w-full touch-manipulation items-center gap-3
        px-4 py-3
        text-xs font-semibold tracking-wide
        text-slate-700
        transition-colors
        active:bg-slate-100
        dark:text-slate-200
        dark:active:bg-[#1a2130]
        sm:hover:bg-slate-100
        sm:dark:hover:bg-[#1a2130]
        ${className}
      `}
    >
      {icon}
      {label}
    </button>
  );
}