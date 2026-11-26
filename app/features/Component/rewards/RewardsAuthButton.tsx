"use client";

import { useCallback, useEffect, useState } from "react";
import {
  useAccount,
  useChainId,
  useSignMessage,
  useSwitchChain,
} from "wagmi";
import { LogIn, LogOut, ShieldCheck, Loader2 } from "lucide-react";

const BASE_CHAIN_ID = 8453;

interface AuthResponse {
  success?: boolean;
  authenticated?: boolean;
  address?: string;
  message?: string;
}

export function RewardsAuthButton() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChainAsync } = useSwitchChain();
  const { signMessageAsync } = useSignMessage();

  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sessionAddress, setSessionAddress] = useState("");
  const [error, setError] = useState("");

  const checkSession = useCallback(async () => {
    if (!isConnected || !address) {
      setAuthenticated(false);
      setSessionAddress("");
      return;
    }

    try {
      const response = await fetch("/api/rewards/auth/me", {
        cache: "no-store",
      });

      const data: AuthResponse = await response.json();

      const matches =
        data.authenticated === true &&
        data.address?.toLowerCase() === address.toLowerCase();

      setAuthenticated(matches);
      setSessionAddress(matches ? data.address ?? "" : "");

      // Logout jika session milik wallet yang berbeda.
      if (data.authenticated && !matches) {
        await fetch("/api/rewards/auth/logout", {
          method: "POST",
        });
      }
    } catch {
      setAuthenticated(false);
      setSessionAddress("");
    }
  }, [address, isConnected]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  async function login() {
    if (!address) {
      setError("Connect your wallet first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // 1. Pastikan menggunakan Base Mainnet.
      if (chainId !== BASE_CHAIN_ID) {
        await switchChainAsync({ chainId: BASE_CHAIN_ID });
      }

      // 2. Request nonce dari backend.
      const nonceResponse = await fetch("/api/rewards/auth/nonce", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ address }),
      });

      const nonceData = await nonceResponse.json();

      if (!nonceResponse.ok || !nonceData.success) {
        throw new Error(
          nonceData.message || "Failed to request authentication nonce."
        );
      }

      // 3. Minta wallet menandatangani pesan.
      const signature = await signMessageAsync({
        message: nonceData.message,
      });

      // 4. Verifikasi signature melalui backend.
      const verifyResponse = await fetch("/api/rewards/auth/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          address,
          message: nonceData.message,
          signature,
        }),
      });

      const verifyData: AuthResponse = await verifyResponse.json();

      if (!verifyResponse.ok || !verifyData.success) {
        throw new Error(
          verifyData.message || "Wallet verification failed."
        );
      }

      await checkSession();
    } catch (err) {
      if (err instanceof Error) {
        setError(
          err.message.includes("User rejected")
            ? "Signature request was rejected."
            : err.message
        );
      } else {
        setError("Authentication failed.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/rewards/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to logout.");
      }

      setAuthenticated(false);
      setSessionAddress("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Logout failed.");
    } finally {
      setLoading(false);
    }
  }

  if (!isConnected) {
    return (
      <div className="text-xs text-muted-foreground">
        Connect your wallet using the ESDS Navbar.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2">
      {authenticated ? (
        <button
          type="button"
          onClick={logout}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-600 transition-colors hover:bg-emerald-500/20 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ShieldCheck className="h-4 w-4" />
          )}

          <span>
            Verified {sessionAddress.slice(0, 6)}...
            {sessionAddress.slice(-4)}
          </span>

          <LogOut className="h-4 w-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={login}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <LogIn className="h-4 w-4" />
          )}

          {loading ? "Verifying..." : "Verify Wallet"}
        </button>
      )}

      {error && (
        <p className="max-w-xs text-right text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}