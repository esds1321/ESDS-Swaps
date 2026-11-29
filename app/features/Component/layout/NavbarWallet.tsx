"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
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
  useSignMessage,
  useSwitchChain,
} from "wagmi";

import { getChainIcon } from "@/app/utills/ChainsLogo";
import { getExplorerUrl } from "@/app/configs/chains";
import ConnectWalletButton from "@/app/features/Component/Swaps/WalletButton";

const BASE_CHAIN_ID = 8453;

interface AuthResponse {
  success?: boolean;
  authenticated?: boolean;
  address?: string;
  message?: string;
}

export default function NavbarWallet() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const processingAddressRef = useRef("");
  const previousAddressRef = useRef("");

  const { address, chain, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { signMessageAsync } = useSignMessage();
  const { switchChainAsync } = useSwitchChain();

  // --------------------------------------------------
  // DROPDOWN HANDLERS
  // --------------------------------------------------

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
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

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      setCopied(false);
    }
  }, [open]);

  // --------------------------------------------------
  // REWARDS AUTHENTICATION
  // Authentication berjalan di background tanpa status UI.
  // --------------------------------------------------

  const checkRewardsSession = useCallback(
    async (walletAddress: string) => {
      const response = await fetch("/api/rewards/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data: AuthResponse = await response.json();

      return (
        response.ok &&
        data.authenticated === true &&
        data.address?.toLowerCase() === walletAddress.toLowerCase()
      );
    },
    []
  );

  const logoutRewardsSession = useCallback(async () => {
    try {
      await fetch("/api/rewards/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Rewards logout error:", error);
    }
  }, []);

  const notifyRewardsAuth = useCallback(
    (authenticated: boolean, walletAddress: string | null) => {
      window.dispatchEvent(
        new CustomEvent("esds:rewards-auth-changed", {
          detail: {
            authenticated,
            address: walletAddress,
          },
        })
      );
    },
    []
  );

  const authenticateRewards = useCallback(
    async (walletAddress: string) => {
      const normalizedAddress = walletAddress.toLowerCase();

      if (processingAddressRef.current === normalizedAddress) {
        return;
      }

      processingAddressRef.current = normalizedAddress;

      try {
        // 1. Check existing Rewards session.
        const existingSession =
          await checkRewardsSession(walletAddress);

        if (existingSession) {
          notifyRewardsAuth(true, walletAddress);
          return;
        }

        // 2. Clear previous session.
        await logoutRewardsSession();

        // 3. Ensure Base Mainnet.
        if (chain?.id !== BASE_CHAIN_ID) {
          await switchChainAsync({
            chainId: BASE_CHAIN_ID,
          });
        }

        // 4. Request authentication nonce.
        const nonceResponse = await fetch(
          "/api/rewards/auth/nonce",
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              address: walletAddress,
            }),
          }
        );

        const nonceData = await nonceResponse.json();

        if (!nonceResponse.ok || !nonceData.success) {
          throw new Error(
            nonceData.message ||
              "Failed to request authentication nonce."
          );
        }

        // 5. Request wallet signature.
        const signature = await signMessageAsync({
          message: nonceData.message,
        });

        // 6. Verify signature on backend.
        const verifyResponse = await fetch(
          "/api/rewards/auth/verify",
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              address: walletAddress,
              message: nonceData.message,
              signature,
            }),
          }
        );

        const verifyData: AuthResponse =
          await verifyResponse.json();

        if (!verifyResponse.ok || !verifyData.success) {
          throw new Error(
            verifyData.message || "Wallet verification failed."
          );
        }

        // 7. Confirm session.
        const confirmed =
          await checkRewardsSession(walletAddress);

        if (!confirmed) {
          throw new Error(
            "Authentication completed but session was not confirmed."
          );
        }

        // Notify Rewards page.
        notifyRewardsAuth(true, walletAddress);
      } catch (error) {
        console.error("Rewards authentication error:", error);

        notifyRewardsAuth(false, null);
      } finally {
        processingAddressRef.current = "";
      }
    },
    [
      chain?.id,
      checkRewardsSession,
      logoutRewardsSession,
      notifyRewardsAuth,
      signMessageAsync,
      switchChainAsync,
    ]
  );

  // --------------------------------------------------
  // AUTOMATIC REWARDS AUTHENTICATION
  // --------------------------------------------------

  useEffect(() => {
    if (!isConnected || !address) {
      // Reset when wallet disconnects.
      if (previousAddressRef.current) {
        previousAddressRef.current = "";
        processingAddressRef.current = "";

        void logoutRewardsSession();
        notifyRewardsAuth(false, null);
      }

      return;
    }

    const normalizedAddress = address.toLowerCase();

    // Avoid repeating authentication for the same wallet.
    if (previousAddressRef.current === normalizedAddress) {
      return;
    }

    previousAddressRef.current = normalizedAddress;

    void authenticateRewards(address);
  }, [
    address,
    isConnected,
    authenticateRewards,
    logoutRewardsSession,
    notifyRewardsAuth,
  ]);

  // --------------------------------------------------
  // WALLET ACTIONS
  // --------------------------------------------------

  async function copyAddress() {
    if (!address) return;

    try {
      await navigator.clipboard.writeText(address);

      setCopied(true);

      window.setTimeout(() => {
        setOpen(false);
      }, 1200);
    } catch (error) {
      console.error("Copy failed:", error);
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

  async function handleDisconnect() {
    setOpen(false);

    await logoutRewardsSession();

    previousAddressRef.current = "";
    processingAddressRef.current = "";

    notifyRewardsAuth(false, null);

    disconnect();
  }

  // --------------------------------------------------
  // WALLET NOT CONNECTED
  // --------------------------------------------------

  if (!isConnected || !address) {
    return <ConnectWalletButton />;
  }

  const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;

  // --------------------------------------------------
  // CONNECTED WALLET UI
  // --------------------------------------------------

  return (
    <div ref={wrapperRef} className="relative z-50">
      {/* Wallet Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Wallet menu"
        className="
          flex items-center gap-2 sm:gap-3
          rounded-xl border
          border-slate-200 dark:border-slate-800/60
          bg-slate-50 dark:bg-[#131823]
          px-2.5 sm:px-3.5 py-2
          text-slate-900 dark:text-white
          transition-all duration-200
          hover:border-blue-500/40
          hover:bg-slate-100
          dark:hover:bg-[#1a2130]
          active:scale-[0.98]
        "
      >
        {chain && (
          <Image
            src={getChainIcon(chain.id)}
            alt={chain.name}
            width={20}
            height={20}
            className="rounded-full"
          />
        )}

        <span className="text-xs font-semibold sm:text-sm">
          {shortAddress}
        </span>

        <ChevronDown
          size={15}
          className={`shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      <div
        className={`
          absolute right-0 mt-3
          w-[260px] sm:w-64
          overflow-hidden rounded-2xl border
          border-slate-200 dark:border-slate-800/60
          bg-white dark:bg-[#131823]
          shadow-xl
          transition-all duration-200
          ${
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0"
          }
        `}
      >
        {/* Wallet Information */}
        <div className="border-b border-slate-200 p-4 dark:border-slate-800/60">
          <div className="flex items-center gap-3">
            {chain && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800/60 dark:bg-[#0b0e14]">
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
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                {chain?.name || "Connected Wallet"}
              </p>

              <p className="mt-0.5 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                {shortAddress}
              </p>
            </div>
          </div>
        </div>

        {/* Copy Address */}
        <MenuButton
          onClick={copyAddress}
          icon={
            copied ? (
              <Check size={16} className="text-green-500" />
            ) : (
              <Copy size={16} />
            )
          }
          label={copied ? "Copied!" : "Copy Address"}
          className={
            copied
              ? "text-green-600 dark:text-green-400"
              : ""
          }
        />

        {/* Explorer */}
        <MenuButton
          onClick={openExplorer}
          icon={<ExternalLink size={16} />}
          label="View Explorer"
        />

        {/* Disconnect */}
        <button
          type="button"
          onClick={handleDisconnect}
          className="
            flex w-full items-center gap-3
            border-t border-slate-200
            px-4 py-3
            text-sm font-medium
            text-red-600
            transition-colors
            hover:bg-red-500/5
            dark:border-slate-800/60
            dark:text-red-400
            dark:hover:bg-red-500/10
          "
        >
          <LogOut size={16} />
          Disconnect
        </button>
      </div>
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
  icon: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex w-full items-center gap-3
        px-4 py-3
        text-sm font-medium
        text-slate-700
        transition-colors
        hover:bg-slate-100
        dark:text-slate-200
        dark:hover:bg-[#1a2130]
        ${className}
      `}
    >
      {icon}
      {label}
    </button>
  );
}