"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import { Check, ChevronDown, Search } from "lucide-react";
import { currencyLogos } from "@/app/utills/CurrencyLogo";
import { Button } from "@/app/features/Component/Swaps/ui/button";
import { Input } from "@/app/features/Component/Swaps/ui/input";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/features/Component/Swaps/ui/dialog";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface Currency {
  code: string;
  name: string;
  symbol: string;
  logo: string;
}

const currencies: Currency[] = [
  {
    code: "IDR",
    name: "Indonesian Rupiah",
    symbol: "Rp",
    // Mengambil data dari currencyLogos, fallback ke emoji jika tidak ada
    logo: currencyLogos["IDR"] || "🇮🇩",
  },
  {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    logo: currencyLogos["USD"] || "🇺🇸",
  },
  {
    code: "SGD",
    name: "Singapore Dollar",
    symbol: "S$",
    logo: currencyLogos["SGD"] || "🇸🇬",
  },
  {
    code: "MYR",
    name: "Malaysian Ringgit",
    symbol: "RM",
    logo: currencyLogos["MYR"] || "🇲🇾",
  },
  {
    code: "THB",
    name: "Thai Baht",
    symbol: "฿",
    logo: currencyLogos["THB"] || "🇹🇭",
  },
  {
    code: "PHP",
    name: "Philippine Peso",
    symbol: "₱",
    logo: currencyLogos["PHP"] || "🇵🇭",
  },
  {
    code: "VND",
    name: "Vietnamese Dong",
    symbol: "₫",
    logo: currencyLogos["VND"] || "🇻🇳",
  },
];

// Helper Component untuk handle format Logo (URL Gambar vs Emoji)
const CurrencyLogo = ({ logo, name, className = "" }: { logo: string; name: string; className?: string }) => {
  // Cek apakah logo berupa path/url gambar
  const isImage = logo?.startsWith("http") || logo?.startsWith("/") || logo?.startsWith("data:image");

  if (isImage) {
    return (
      <img
        src={logo}
        alt={`${name} logo`}
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }

  // Render emoji jika tidak berupa gambar
  return <span className={`flex shrink-0 items-center justify-center ${className}`}>{logo}</span>;
};

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function CurrencySelector({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const current = currencies.find((c) => c.code === value) ?? currencies[0];

  const filtered = useMemo(() => {
    return currencies.filter(
      (currency) =>
        currency.code.toLowerCase().includes(search.toLowerCase()) ||
        currency.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className={`${orbitron.className} flex w-full min-w-0 flex-col space-y-1.5`}>
      <label className="text-[11px] font-semibold tracking-wider text-muted-foreground sm:text-xs">
        Fiat Currency
      </label>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              className={`${orbitron.className} flex h-[52px] w-full min-w-0 items-center justify-between gap-1 border-gray-200 px-3 py-2 shadow-sm dark:border-zinc-800`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
                <CurrencyLogo
                  logo={current.logo}
                  name={current.name}
                  className="h-6 w-6 text-xl sm:h-7 sm:w-7 sm:text-2xl"
                />

                <div className="flex min-w-0 flex-col items-start overflow-hidden text-left">
                  <span className="w-full truncate text-xs font-bold leading-tight tracking-wide text-foreground sm:text-sm">
                    {current.code}
                  </span>
                  <span className="w-full truncate text-[10px] font-medium leading-tight tracking-normal text-muted-foreground">
                    {current.name}
                  </span>
                </div>
              </div>

              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Button>
          }
        />

        <DialogContent className={`${orbitron.className} w-[95vw] max-w-md rounded-2xl p-4 sm:p-6`}>
          <DialogHeader>
            <DialogTitle className="text-sm font-bold tracking-wide sm:text-base">
              Select Currency
            </DialogTitle>
          </DialogHeader>

          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search currency..."
              className={`${orbitron.className} bg-muted/50 pl-9 text-xs tracking-wide`}
            />
          </div>

          <div className="mt-2 max-h-[50vh] space-y-1 overflow-y-auto pr-1">
            {filtered.map((currency) => (
              <button
                key={currency.code}
                type="button"
                onClick={() => {
                  onChange(currency.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl p-3 text-left transition-colors hover:bg-accent ${
                  currency.code === value ? "bg-accent/50" : ""
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <CurrencyLogo
                    logo={currency.logo}
                    name={currency.name}
                    className="h-8 w-8 text-2xl"
                  />

                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold tracking-wide text-foreground sm:text-sm">
                      {currency.code}
                    </p>
                    <p className="truncate text-[11px] font-medium tracking-normal text-muted-foreground">
                      {currency.name}
                    </p>
                  </div>
                </div>

                {currency.code === value && (
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                )}
              </button>
            ))}

            {filtered.length === 0 && (
              <div className="py-8 text-center text-xs font-medium tracking-wide text-muted-foreground">
                No currency found.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}