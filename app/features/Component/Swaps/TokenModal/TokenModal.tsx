"use client";

import { useEffect, useMemo, useState } from "react";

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

interface TokenModalProps {
  open: boolean;
  onClose: () => void;
  initialChainId: number;
  onSelect: (
    token: TokenInfo,
    chainId: number
  ) => void;
}

export default function TokenModal({
  open,
  onClose,
  initialChainId,
  onSelect,
}: TokenModalProps) {
  const [search, setSearch] = useState("");

  const [
    selectedChainId,
    setSelectedChainId,
  ] = useState(initialChainId);

  useEffect(() => {
    if (open) {
      setSelectedChainId(initialChainId);
      setSearch("");
    }
  }, [open, initialChainId]);

  /*
  ==========================================
  Tokens
  ==========================================
  */

  const tokenQuery = useTokens(selectedChainId);

  const tokens: TokenInfo[] = Array.isArray(tokenQuery.data)
    ? tokenQuery.data
    : [];

  const loading =
    tokenQuery.isLoading || tokenQuery.isFetching;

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
  Filter
  ==========================================
  */

  const listTokens = useMemo(() => {
    const source =
      searchedTokens.length > 0
        ? searchedTokens
        : tokens;

    return source.filter(
      (token) =>
        token.chainId === selectedChainId &&
        !!token.address
    );
  }, [searchedTokens, tokens, selectedChainId]);

  const favoriteTokens = useMemo(() => {
    return listTokens.filter((token) =>
      favorites.includes(
        `${token.chainId}:${token.address.toLowerCase()}`
      )
    );
  }, [favorites, listTokens]);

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
    onClose();
  }

  function handleSelect(token: TokenInfo) {
    addRecent(token.address, token.chainId);
    onSelect(token, selectedChainId);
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
      console.error(err);
    }
  }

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
        className="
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
        "
      >
        {/* PERUBAHAN 1: flex-col pada mobile agar sidebar berada di atas, md:flex-row di desktop */}
        <div className="flex flex-col md:flex-row h-full w-full overflow-hidden">
          
          <TokenSidebar
            selectedChainId={selectedChainId}
            onChainChange={setSelectedChainId}
          />

          {/* PERUBAHAN 2: Menambahkan overflow-hidden agar pembungkus kanan tidak meluber keluar modal */}
          <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
            <DialogHeader
              className="
                shrink-0            {/* Mengunci ukuran header agar tidak mengecil saat di-scroll */}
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

              <TokenHeader onClose={handleClose} />

              <div className="space-y-4 border-t border-slate-200 dark:border-slate-800/60 p-4">
                <TokenSearch
                  value={search}
                  onChange={setSearch}
                />

                <TokenImport
                  isAddressSearch={isAddressSearch}
                  address={address}
                  hasTokens={listTokens.length > 0}
                  importing={importing}
                  error={importError}
                  onImport={handleImport}
                />
              </div>
            </DialogHeader>

            {/* TokenBody otomatis menerima flex-1 dan memiliki scroll inside dari komponen aslinya */}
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