"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Copy, Check, ExternalLink, LogOut, ChevronDown } from "lucide-react";
import { useAccount, useDisconnect } from "wagmi";

import { getChainIcon } from "@/app/utills/ChainsLogo";
import { getExplorerUrl } from "@/app/configs/chains";
import ConnectWalletButton from "@/app/features/Component/Swaps/WalletButton";

export default function NavbarWallet() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { address, chain, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Reset status copy jika modal ditutup oleh user
  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  if (!isConnected || !address) {
    return <ConnectWalletButton />;
  }

  const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;

  async function copyAddress() {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      
      // Memberikan waktu user melihat indikator "Copied!" lalu tutup otomatis
      setTimeout(() => {
        setOpen(false);
      }, 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  function openExplorer() {
    if (!chain) return;
    window.open(`${getExplorerUrl(chain.id)}/address/${address}`, "_blank");
    setOpen(false);
  }

  return (
    <div ref={wrapperRef} className="relative z-50">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="
          flex items-center gap-3 rounded-xl border
          border-slate-200 dark:border-white/10
          bg-white dark:bg-slate-900
          px-4 py-2
          text-slate-900 dark:text-white
          transition-all
          hover:bg-slate-50 dark:hover:bg-slate-800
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
        <span className="text-sm font-medium">{shortAddress}</span>
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`
          absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border
          border-slate-200 dark:border-white/10
          bg-white dark:bg-slate-900
          shadow-2xl transition-all duration-200
          ${open ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}
        `}
      >
        <div className="border-b border-slate-200 dark:border-white/10 p-4">
          <div className="flex items-center gap-3">
            {chain && (
              <Image
                src={getChainIcon(chain.id)}
                alt={chain.name}
                width={28}
                height={28}
                className="rounded-full"
              />
            )}
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{chain?.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{shortAddress}</p>
            </div>
          </div>
        </div>

        {/* Tombol Copy dengan feedback visual yang responsif */}
        <MenuButton 
          onClick={copyAddress} 
          icon={copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />} 
          label={copied ? "Copied!" : "Copy Address"} 
          className={copied ? "text-green-500 dark:text-green-400 bg-green-500/5" : ""}
        />
        
        <MenuButton onClick={openExplorer} icon={<ExternalLink size={16} />} label="View Explorer" />
        
        <button
          onClick={() => { disconnect(); setOpen(false); }}
          className="
            flex w-full items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400
            transition hover:bg-slate-50 dark:hover:bg-slate-800
          "
        >
          <LogOut size={16} />
          Disconnect
        </button>
      </div>
    </div>
  );
}

// Komponen pembantu untuk tombol menu agar kode lebih bersih
function MenuButton({ 
  onClick, 
  icon, 
  label,
  className = "" 
}: { 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex w-full items-center gap-3 px-4 py-3 text-slate-700 dark:text-slate-200
        transition hover:bg-slate-50 dark:hover:bg-slate-800 ${className}
      `}
    >
      {icon}
      {label}
    </button>
  );
}