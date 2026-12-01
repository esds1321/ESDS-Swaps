"use client";

import { Orbitron } from "next/font/google";
import { AlertTriangle, Download } from "lucide-react";

import { Button } from "@/app/features/Component/Swaps/ui/button";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenImportProps {
  isAddressSearch: boolean;
  address: `0x${string}` | null;
  hasTokens: boolean;
  importing: boolean;
  error?: string | null;
  onImport: () => void;
}

export default function TokenImport({
  isAddressSearch,
  address,
  hasTokens,
  importing,
  error,
  onImport,
}: TokenImportProps) {
  const canImport =
    isAddressSearch &&
    address !== null &&
    !hasTokens;

  if (!canImport && !error) {
    return null;
  }

  return (
    <div className={`${orbitron.className} space-y-4 p-4`}>
      {canImport && (
        <div
          className="
            rounded-2xl
            border
            border-border
            bg-muted/30
            p-4
          "
        >
          <div className="flex items-start gap-3">
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center

                rounded-xl

                bg-primary/10
                text-primary
              "
            >
              <Download size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <h3
                className="
                  text-sm
                  font-semibold
                  text-foreground
                "
              >
                Import Custom Token
              </h3>

              <p
                className="
                  mt-2
                  break-all

                  rounded-lg
                  bg-background

                  px-3
                  py-2

                  font-mono
                  text-xs

                  text-muted-foreground
                "
              >
                {address}
              </p>

              <div
                className="
                  mt-3
                  flex
                  items-start
                  gap-2

                  text-xs
                  text-muted-foreground
                "
              >
                <AlertTriangle
                  size={14}
                  className="mt-0.5 shrink-0"
                />

                <span>
                  Anyone can create a token. Make sure you trust
                  this contract before importing it.
                </span>
              </div>

              <Button
                type="button"
                onClick={onImport}
                disabled={importing}
                className="
                  mt-4
                  h-10
                  w-full
                  rounded-xl
                "
              >
                {importing
                  ? "Importing..."
                  : "Import Token"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div
          className="
            rounded-xl
            border
            border-destructive/30

            bg-destructive/10

            px-4
            py-3

            text-sm
            text-destructive
          "
        >
          {error}
        </div>
      )}
    </div>
  );
}