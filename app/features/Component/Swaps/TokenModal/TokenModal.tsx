"use client";

import { useEffect, useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import { BriefcaseBusiness, Coins } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

import type { TokenInfo } from "@/app/types/token";

import { useTokens } from "@/app/features/Component/hooks/useTokens";
import { useImportToken } from "@/app/features/Component/hooks/useImportToken";
import { useTokenSearch } from "@/app/features/Component/hooks/useTokenSearch";
import { useTokenPreferenceStore } from "@/app/store/token-preference-store";

import TokenHeader from "./TokenHeader";
import TokenSearch from "./TokenSearch";
import TokenSidebar from "./TokenSidebar";
import TokenImport from "./TokenImport";
import TokenBody from "./TokenPanel";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type AssetCategory = "all" | "crypto" | "stock";

interface TokenModalProps {
  open: boolean;
  onClose: () => void;
  initialChainId: number;
  onSelect: (token: TokenInfo, chainId: number) => void;
}

/*
==========================================
STOCK DETECTION
==========================================
*/

function isStockToken(token: TokenInfo): boolean {
  const symbol = (token.symbol ?? "")
    .trim()
    .toUpperCase();

  const name = (token.name ?? "")
    .trim()
    .toUpperCase();

  /*
  Explicit tokenized stock symbols
  */

  const stockSymbols = [
    "ANTC",
    "AAPLC",
    "GOOGLC",
    "GOOGC",
    "TSLAC",
    "NVDA",
    "NVDAC",
    "MSFTC",
    "AMZNC",
    "METAC",
    "NFLXC",
    "COINC",
    "MSTRC",
    "WTCOIN",
    "WTSPYM",
    "WTAAPL",
    "WTTSLA",
    "WTNVDA",
    "WTMSFT",
    "WTGOOGL",
    "WTAMZN",
    "WTMETA",
    "WTNFLX",
    "WTSM",
    "WTS&P",
  ];

  if (stockSymbols.includes(symbol)) {
    return true;
  }

  /*
  Stock-related token names
  */

  const stockKeywords = [
    "ANTC",
    "APPLE INC",
    "APPLE",
    "MICROSOFT",
    "TESLA",
    "NVIDIA",
    "AMAZON",
    "GOOGLE",
    "ALPHABET",
    "META PLATFORMS",
    "NETFLIX",
    "COINBASE GLOBAL",
    "BERKSHIRE HATHAWAY",
    "SPDR",
    "S&P 500",
    "NASDAQ",
    "NYSE",
    "STOCK",
    "EQUITY",
    "ETF",
    "TOKENIZED STOCK",
    "TOKENIZED EQUITY",
  ];

  if (
    stockKeywords.some((keyword) =>
      name.includes(keyword)
    )
  ) {
    return true;
  }

  /*
  Common tokenized stock symbol patterns
  */

  if (
    symbol.startsWith("WT") &&
    symbol.length >= 4
  ) {
    return true;
  }

  /*
  Coinbase tokenized stock naming pattern

  Example:
  AAPLC
  GOOGLC
  MSFTC
  AMZNC
  */

  if (
    symbol.endsWith("C") &&
    symbol.length >= 4 &&
    symbol.length <= 7
  ) {
    const baseSymbol = symbol.slice(0, -1);

    const knownCompanies = [
      "ANTC",
      "AAPL",
      "GOOGL",
      "GOOG",
      "TSLA",
      "NVDA",
      "MSFT",
      "AMZN",
      "META",
      "NFLX",
      "COIN",
      "MSTR",
    ];

    if (knownCompanies.includes(baseSymbol)) {
      return true;
    }
  }

  return false;
}

function isCryptoToken(token: TokenInfo): boolean {
  return !isStockToken(token);
}

/*
==========================================
COMPONENT
==========================================
*/

export default function TokenModal({
  open,
  onClose,
  initialChainId,
  onSelect,
}: TokenModalProps) {
  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<AssetCategory>("all");

  const [selectedChainId, setSelectedChainId] =
    useState(initialChainId);

  /*
  ==========================================
  Modal Reset
  ==========================================
  */

  useEffect(() => {
    if (open) {
      setSelectedChainId(initialChainId);
      setSearch("");
      setCategory("all");
    }
  }, [open, initialChainId]);

  /*
  ==========================================
  Tokens
  ==========================================
  */

  const tokenQuery = useTokens(selectedChainId);

  const tokens: TokenInfo[] = Array.isArray(
    tokenQuery.data
  )
    ? tokenQuery.data
    : [];

  const loading =
    tokenQuery.isLoading ||
    tokenQuery.isFetching;

  /*
  ==========================================
  Search
  ==========================================
  */

  const {
    tokens: searchedTokens,
    isAddressSearch,
    address,
  } = useTokenSearch({
    search,
    tokens,
  });

  /*
  ==========================================
  Import Token
  ==========================================
  */

  const {
    importToken,
    loading: importing,
    error: importError,
  } = useImportToken();

  /*
  ==========================================
  Preferences
  ==========================================
  */

  const recent = useTokenPreferenceStore(
    (s) => s.recent
  );

  const favorites = useTokenPreferenceStore(
    (s) => s.favorites
  );

  const addRecent = useTokenPreferenceStore(
    (s) => s.addRecent
  );

  const toggleFavorite = useTokenPreferenceStore(
    (s) => s.toggleFavorite
  );

  const isFavorite = useTokenPreferenceStore(
    (s) => s.isFavorite
  );

  /*
  ==========================================
  Category Filtering
  ==========================================
  */

  const listTokens = useMemo(() => {
    const source = search.trim()
      ? searchedTokens
      : tokens;

    const validTokens = source.filter(
      (token) =>
        Number(token.chainId) ===
          Number(selectedChainId) &&
        !!token.address
    );

    switch (category) {
      case "crypto":
        return validTokens.filter(isCryptoToken);

      case "stock":
        return validTokens.filter(isStockToken);

      case "all":
      default:
        return validTokens;
    }
  }, [
    searchedTokens,
    tokens,
    selectedChainId,
    category,
    search,
  ]);

  /*
  ==========================================
  Favorites
  ==========================================
  */

  const favoriteTokens = useMemo(() => {
    return listTokens.filter((token) =>
      favorites.includes(
        `${token.chainId}:${token.address.toLowerCase()}`
      )
    );
  }, [favorites, listTokens]);

  /*
  ==========================================
  Recent
  ==========================================
  */

  const recentTokens = useMemo(() => {
    return listTokens.filter((token) =>
      recent.includes(
        `${token.chainId}:${token.address.toLowerCase()}`
      )
    );
  }, [recent, listTokens]);

  /*
  ==========================================
  Actions
  ==========================================
  */

  function handleClose() {
    setSearch("");
    setCategory("all");
    onClose();
  }

  function handleSelect(token: TokenInfo) {
    addRecent(
      token.address,
      token.chainId
    );

    onSelect(
      token,
      selectedChainId
    );

    handleClose();
  }

  async function handleImport() {
    if (!address) return;

    try {
      const token = await importToken({
        address,
        chainId: selectedChainId,
      });

      if (token) {
        handleSelect(token);
      }
    } catch (err) {
      console.error(
        "Failed to import token:",
        err
      );
    }
  }

  /*
  ==========================================
  Categories
  ==========================================
  */

  const categories: {
    id: AssetCategory;
    label: string;
    icon?: React.ReactNode;
  }[] = [
    {
      id: "all",
      label: "All",
    },
    {
      id: "crypto",
      label: "Crypto",
      icon: (
        <Coins className="h-3.5 w-3.5" />
      ),
    },
    {
      id: "stock",
      label: "Stock",
      icon: (
        <BriefcaseBusiness className="h-3.5 w-3.5" />
      ),
    },
  ];

  /*
  ==========================================
  UI
  ==========================================
  */

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) {
          handleClose();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className={`
          ${orbitron.className}
          w-[calc(100vw-24px)]
          max-w-sm
          md:max-w-5xl
          h-[90dvh]
          max-h-[90dvh]
          overflow-hidden
          rounded-3xl

          border
          border-slate-200
          dark:border-slate-800/60

          bg-white
          dark:bg-[#0b0e14]

          text-slate-900
          dark:text-slate-100

          p-0
          shadow-2xl
          dark:shadow-black/50
        `}
      >
        <div
          className="
            flex
            h-full
            w-full
            flex-col
            overflow-hidden
            md:flex-row
          "
        >
          {/* Network Sidebar */}

          <TokenSidebar
            selectedChainId={selectedChainId}
            onChainChange={setSelectedChainId}
          />

          {/* Main Content */}

          <div
            className="
              flex
              min-w-0
              flex-1
              flex-col
              overflow-hidden
            "
          >
            <DialogHeader
              className="
                shrink-0
                border-b
                border-slate-200
                dark:border-slate-800/60

                bg-white
                dark:bg-[#0b0e14]

                p-0
              "
            >
              <DialogTitle className="sr-only">
                Select Token
              </DialogTitle>

              <TokenHeader
                onClose={handleClose}
              />

              <div
                className="
                  space-y-3
                  border-t
                  border-slate-200
                  dark:border-slate-800/60
                  p-4
                "
              >
                {/* Search */}

                <TokenSearch
                  value={search}
                  onChange={setSearch}
                />

                {/* Import Token */}

                <TokenImport
                  isAddressSearch={isAddressSearch}
                  address={address}
                  hasTokens={listTokens.length > 0}
                  importing={importing}
                  error={importError}
                  onImport={handleImport}
                />

                {/* Category Tabs */}

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    overflow-x-auto
                    scrollbar-none
                  "
                >
                  {categories.map((item) => {
                    const active =
                      category === item.id;

                    const count =
                      item.id === "all"
                        ? tokens.length
                        : item.id === "crypto"
                        ? tokens.filter(
                            isCryptoToken
                          ).length
                        : tokens.filter(
                            isStockToken
                          ).length;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setCategory(item.id)
                        }
                        className={`
                          inline-flex
                          shrink-0
                          items-center
                          justify-center
                          gap-1.5
                          rounded-full
                          px-4
                          py-2
                          text-xs
                          font-semibold
                          transition-all
                          duration-200

                          ${
                            active
                              ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-black"
                              : "border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:bg-slate-800"
                          }
                        `}
                      >
                        {item.icon}

                        {item.label}

                        <span
                          className={`
                            ml-1
                            rounded-full
                            px-1.5
                            py-0.5
                            text-[10px]

                            ${
                              active
                                ? "bg-white/20 text-white dark:bg-black/10 dark:text-black"
                                : "bg-slate-200 text-slate-500 dark:bg-slate-800"
                            }
                          `}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </DialogHeader>

            {/* Token List */}

            <TokenBody
              loading={loading}
              tokens={listTokens}
              favoriteTokens={favoriteTokens}
              recentTokens={recentTokens}
              onSelect={handleSelect}
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}