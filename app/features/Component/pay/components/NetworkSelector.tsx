"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import { Check, ChevronDown, Search } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/features/Component/Swaps/ui/dialog";
import { Input } from "@/app/features/Component/Swaps/ui/input";

// ASUMSI: Sesuaikan import ini dengan nama variabel yang diekspor dari ChainsLogo.ts
// Misalnya jika berupa object map: { 1: "/eth.png", 56: "/bnb.png" }
import { getChainLogo } from "@/app/utills/ChainsLogo"; 

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Network {
  id: number;
  name: string;
  symbol: string;
  logo: string; 
  gas: string;
  eta: string;
}

const networks: Network[] = [
  {
    id: 8453,
    name: "Base",
    symbol: "BASE",
    // Mengambil data dari chainLogos, fallback ke emoji jika tidak ada
    logo: getChainLogo(8453) || "🔵",
    gas: "~0.0001 ETH",
    eta: "~2 sec",
  },
  {
    id: 1,
    name: "Ethereum",
    symbol: "ETH",
    logo: getChainLogo(1) || "🟣",
    gas: "~0.001 ETH",
    eta: "~15 sec",
  },
  {
    id: 56,
    name: "BNB Chain",
    symbol: "BNB",
    logo: getChainLogo(56) || "🟡",
    gas: "~0.0003 BNB",
    eta: "~3 sec",
  },
  {
    id: 42161,
    name: "Arbitrum",
    symbol: "ARB",
    logo: getChainLogo(42161) || "🔷",
    gas: "~0.0001 ETH",
    eta: "~2 sec",
  },
  {
    id: 10,
    name: "Optimism",
    symbol: "OP",
    logo: getChainLogo(10) || "🔴",
    gas: "~0.0001 ETH",
    eta: "~2 sec",
  },
  {
    id: 137,
    name: "Polygon",
    symbol: "POL",
    logo: getChainLogo(137) || "🟣",
    gas: "~0.01 POL",
    eta: "~3 sec",
  },
];

// Helper Component untuk handle format Logo (URL Gambar vs Emoji)
const NetworkLogo = ({ logo, name, className = "" }: { logo: string; name: string; className?: string }) => {
  // Cek apakah logo berupa path/url gambar
  const isImage = logo?.startsWith("http") || logo?.startsWith("/") || logo?.startsWith("data:image");

  if (isImage) {
    return (
      <img
        src={logo}
        alt={`${name} logo`}
        className={`shrink-0 rounded-full object-contain ${className}`}
      />
    );
  }

  // Render emoji jika tidak berupa gambar
  return <span className={`shrink-0 flex items-center justify-center ${className}`}>{logo}</span>;
};

interface NetworkSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function NetworkSelector({
  value,
  onChange,
}: NetworkSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const current =
    networks.find((network) => network.name === value) ?? networks[0];

  const filtered = useMemo(() => {
    return networks.filter(
      (network) =>
        network.name.toLowerCase().includes(search.toLowerCase()) ||
        network.symbol.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className={`${orbitron.className} flex w-full flex-col space-y-1.5 min-w-0`}>
      <label className="text-xs sm:text-sm font-medium text-muted-foreground">
        Payment Network
      </label>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="w-full text-left outline-none">
          <div className="flex h-[52px] w-full min-w-0 cursor-pointer items-center justify-between gap-1 rounded-md border border-gray-200 bg-background px-3 py-2 shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground dark:border-zinc-800">
            <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
              <NetworkLogo 
                logo={current.logo} 
                name={current.name} 
                className="h-6 w-6 sm:h-7 sm:w-7 text-xl sm:text-2xl"
              />

              <div className="flex min-w-0 flex-col items-start overflow-hidden text-left">
                <span className="w-full truncate text-sm font-medium leading-tight text-foreground">
                  {current.name}
                </span>
                <span className="w-full truncate text-[10px] leading-tight text-muted-foreground sm:text-xs">
                  {current.gas}
                </span>
              </div>
            </div>

            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
        </DialogTrigger>

        <DialogContent className={`${orbitron.className} w-[95vw] max-w-lg rounded-2xl p-4 sm:p-6`}>
          <DialogHeader>
            <DialogTitle>Select Network</DialogTitle>
          </DialogHeader>

          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search network..."
              className="pl-9 bg-muted/50"
            />
          </div>

          <div className="mt-2 max-h-[50vh] space-y-2 overflow-y-auto pr-1">
            {filtered.map((network) => (
              <button
                key={network.id}
                onClick={() => {
                  onChange(network.name);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl border p-3 transition-colors hover:bg-accent sm:p-4 ${
                  network.name === value
                    ? "border-primary/50 bg-accent/30"
                    : "border-border"
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <NetworkLogo 
                    logo={network.logo} 
                    name={network.name}
                    className="h-8 w-8 sm:h-10 sm:w-10 text-2xl sm:text-3xl" 
                  />

                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-foreground sm:text-base">
                        {network.name}
                      </p>
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        {network.symbol}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-col sm:flex-row sm:items-center sm:gap-3">
                      <p className="text-[10px] text-muted-foreground sm:text-xs">
                        Gas: {network.gas}
                      </p>
                      <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
                      <p className="text-[10px] text-green-600 dark:text-green-500 sm:text-xs">
                        ETA: {network.eta}
                      </p>
                    </div>
                  </div>
                </div>

                {network.name === value && (
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                )}
              </button>
            ))}

            {filtered.length === 0 && (
              <div className="py-8 text-center text-sm text-muted-foreground">
                No network found.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}