"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useAccount,
  useSignMessage,
  useSwitchChain,
} from "wagmi";

import { RewardsHeader } from "./RewardsHeader";
import { RewardsOverview } from "./RewardsOverview";
import { RewardsLevel } from "./RewardsLevel";
import { RewardsHistory } from "./QuestHistory";
import { RewardsLeaderboard } from "./RewardsLeaderboard";
import { RewardsBadge } from "./RewardsBadge";
import { RewardsCheckIn } from "./RewardsCheckIn";

const BASE_CHAIN_ID = 8453;

interface RewardsSummary {
  totalXP: number;
  level: number;
  achievementsUnlocked: number;
  rank: number | null;
  participants: number;
}

interface RewardsData {
  success: boolean;
  authenticated: boolean;
  wallet: string;
  summary: RewardsSummary;
  history: Parameters<typeof RewardsHistory>[0]["history"];
  achievements: Parameters<typeof RewardsBadge>[0]["achievements"];
  leaderboard: unknown[];
}

interface AuthResponse {
  success?: boolean;
  authenticated?: boolean;
  address?: string;
  wallet?: string;
  message?: string;
}

interface NonceResponse extends AuthResponse {
  nonce?: string;
  message?: string;
}

type RewardsAuthEvent = {
  authenticated: boolean;
  address: string | null;
};

const emptySummary: RewardsSummary = {
  totalXP: 0,
  level: 1,
  achievementsUnlocked: 0,
  rank: null,
  participants: 0,
};

async function readApiResponse<T>(
  response: Response
): Promise<T> {
  const text = await response.text();

  if (!text) {
    throw new Error(
      `Server returned an empty response (${response.status}).`
    );
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    console.error(
      "Rewards API returned invalid JSON:",
      response.url,
      text.slice(0, 300)
    );

    throw new Error(
      `Invalid API response (${response.status}).`
    );
  }
}

export default function RewardsPage() {
  const { address, isConnected, chain } = useAccount();

  const { signMessageAsync } = useSignMessage();

  const { switchChainAsync } = useSwitchChain();

  const [summary, setSummary] =
    useState<RewardsSummary>(emptySummary);

  const [history, setHistory] = useState<
    Parameters<typeof RewardsHistory>[0]["history"]
  >([]);

  const [achievements, setAchievements] = useState<
    Parameters<typeof RewardsBadge>[0]["achievements"]
  >([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [authenticated, setAuthenticated] =
    useState(false);

  const [wallet, setWallet] = useState<string | null>(null);

  const [authenticating, setAuthenticating] =
    useState(false);

  const requestIdRef = useRef(0);

  const processingAddressRef = useRef("");

  const authenticatedAddressRef = useRef("");

  const mountedRef = useRef(false);

  // --------------------------------------------------
  // RESET REWARDS DATA
  // --------------------------------------------------

  const resetRewards = useCallback(() => {
    setSummary(emptySummary);
    setHistory([]);
    setAchievements([]);
    setError("");
  }, []);

  // --------------------------------------------------
  // CHECK SESSION
  // --------------------------------------------------

  const checkRewardsSession = useCallback(
    async (walletAddress: string): Promise<boolean> => {
      try {
        const response = await fetch(
          "/api/rewards/auth/me",
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          return false;
        }

        const result =
          await readApiResponse<AuthResponse>(response);

        const sessionAddress =
          result.address || result.wallet;

        return (
          result.authenticated === true &&
          typeof sessionAddress === "string" &&
          sessionAddress.toLowerCase() ===
            walletAddress.toLowerCase()
        );
      } catch (error) {
        console.error(
          "Rewards session check failed:",
          error
        );

        return false;
      }
    },
    []
  );

  // --------------------------------------------------
  // LOAD REWARDS DATA
  // --------------------------------------------------

  const loadRewards = useCallback(async () => {
    const currentRequest = ++requestIdRef.current;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "/api/rewards/data",
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      const result =
        await readApiResponse<RewardsData>(response);

      if (
        currentRequest !== requestIdRef.current ||
        !mountedRef.current
      ) {
        return;
      }

      if (!response.ok || !result.success) {
        if (result.authenticated === false) {
          setAuthenticated(false);
          setWallet(null);

          authenticatedAddressRef.current = "";

          resetRewards();

          return;
        }

        throw new Error(
          "Failed to load Rewards data."
        );
      }

      if (!result.authenticated) {
        setAuthenticated(false);
        setWallet(null);

        authenticatedAddressRef.current = "";

        resetRewards();

        return;
      }

      setAuthenticated(true);

      setWallet(result.wallet);

      authenticatedAddressRef.current =
        result.wallet.toLowerCase();

      setSummary(result.summary ?? emptySummary);

      setHistory(result.history ?? []);

      setAchievements(result.achievements ?? []);
    } catch (err) {
      if (
        currentRequest !== requestIdRef.current ||
        !mountedRef.current
      ) {
        return;
      }

      console.error("REWARDS DATA ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load Rewards data."
      );
    } finally {
      if (
        currentRequest === requestIdRef.current &&
        mountedRef.current
      ) {
        setLoading(false);
      }
    }
  }, [resetRewards]);

  // --------------------------------------------------
  // AUTHENTICATE QUEST
  // --------------------------------------------------

  const authenticateRewards = useCallback(
    async (walletAddress: string) => {
      const normalizedAddress =
        walletAddress.toLowerCase();

      // Prevent duplicate requests.
      if (
        processingAddressRef.current ===
        normalizedAddress
      ) {
        return;
      }

      processingAddressRef.current =
        normalizedAddress;

      try {
        setAuthenticating(true);
        setLoading(true);
        setError("");

        console.log(
          "[Quest Auth] Checking existing session..."
        );

        // 1. Check existing session first.
        const existingSession =
          await checkRewardsSession(walletAddress);

        if (existingSession) {
          console.log(
            "[Quest Auth] Session already exists."
          );

          setAuthenticated(true);
          setWallet(walletAddress);

          authenticatedAddressRef.current =
            normalizedAddress;

          await loadRewards();

          return;
        }

        console.log(
          "[Quest Auth] Session not found. Requesting nonce..."
        );

        // 2. Switch to Base if necessary.
        if (chain?.id !== BASE_CHAIN_ID) {
          console.log(
            "[Quest Auth] Switching to Base..."
          );

          await switchChainAsync({
            chainId: BASE_CHAIN_ID,
          });
        }

        // 3. Request nonce.
        const nonceResponse = await fetch(
          "/api/rewards/auth/nonce",
          {
            method: "POST",
            credentials: "include",
            cache: "no-store",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              address: walletAddress,
            }),
          }
        );

        const nonceData =
          await readApiResponse<NonceResponse>(
            nonceResponse
          );

        if (
          !nonceResponse.ok ||
          nonceData.success !== true
        ) {
          throw new Error(
            nonceData.message ||
              `Nonce request failed (${nonceResponse.status}).`
          );
        }

        if (
          !nonceData.message ||
          typeof nonceData.message !== "string"
        ) {
          throw new Error(
            "Nonce API did not return a message to sign."
          );
        }

        console.log(
          "[Quest Auth] Nonce received."
        );

        // 4. Request signature.
        const signature =
          await signMessageAsync({
            message: nonceData.message,
          });

        console.log(
          "[Quest Auth] Signature received. Verifying..."
        );

        // 5. Verify signature.
        const verifyResponse = await fetch(
          "/api/rewards/auth/verify",
          {
            method: "POST",
            credentials: "include",
            cache: "no-store",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              address: walletAddress,
              message: nonceData.message,
              signature,
            }),
          }
        );

        const verifyData =
          await readApiResponse<AuthResponse>(
            verifyResponse
          );

        if (
          !verifyResponse.ok ||
          verifyData.success !== true
        ) {
          throw new Error(
            verifyData.message ||
              `Wallet verification failed (${verifyResponse.status}).`
          );
        }

        console.log(
          "[Quest Auth] Signature verified."
        );

        // 6. Confirm session.
        const confirmed =
          await checkRewardsSession(walletAddress);

        if (!confirmed) {
          throw new Error(
            "Signature was verified, but Rewards session was not created."
          );
        }

        // 7. Set authenticated state.
        setAuthenticated(true);
        setWallet(walletAddress);

        authenticatedAddressRef.current =
          normalizedAddress;

        // 8. Load Quest data.
        await loadRewards();

        // 9. Notify other Rewards components.
        window.dispatchEvent(
          new CustomEvent(
            "esds:rewards-auth-changed",
            {
              detail: {
                authenticated: true,
                address: walletAddress,
              },
            }
          )
        );

        console.log(
          "[Quest Auth] Authentication complete."
        );
      } catch (err) {
        console.error(
          "[Quest Auth] Authentication failed:",
          err
        );

        setAuthenticated(false);
        setWallet(null);

        authenticatedAddressRef.current = "";

        setError(
          err instanceof Error
            ? err.message
            : "Wallet authentication failed."
        );

        resetRewards();
      } finally {
        processingAddressRef.current = "";

        if (mountedRef.current) {
          setAuthenticating(false);
          setLoading(false);
        }
      }
    },
    [
      address,
      chain?.id,
      checkRewardsSession,
      loadRewards,
      resetRewards,
      signMessageAsync,
      switchChainAsync,
    ]
  );

  // --------------------------------------------------
  // QUEST ENTRY / WALLET CHANGE
  // --------------------------------------------------

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      requestIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    if (!isConnected || !address) {
      requestIdRef.current += 1;

      authenticatedAddressRef.current = "";

      setAuthenticated(false);
      setWallet(null);
      setAuthenticating(false);

      resetRewards();

      setLoading(false);

      return;
    }

    const normalizedAddress =
      address.toLowerCase();

    // Already authenticated with the same wallet.
    if (
      authenticatedAddressRef.current ===
      normalizedAddress
    ) {
      return;
    }

    // Don't run duplicate authentication.
    if (
      processingAddressRef.current ===
      normalizedAddress
    ) {
      return;
    }

    // Wallet changed.
    if (
      authenticatedAddressRef.current &&
      authenticatedAddressRef.current !==
        normalizedAddress
    ) {
      authenticatedAddressRef.current = "";

      setAuthenticated(false);
      setWallet(null);

      resetRewards();
    }

    // Authenticate only inside Quest.
    void authenticateRewards(address);
  }, [
    address,
    isConnected,
    authenticateRewards,
    resetRewards,
  ]);

  // --------------------------------------------------
  // LISTEN TO WALLET DISCONNECT
  // --------------------------------------------------

  useEffect(() => {
    function handleWalletDisconnected() {
      requestIdRef.current += 1;

      authenticatedAddressRef.current = "";
      processingAddressRef.current = "";

      setAuthenticated(false);
      setWallet(null);

      setAuthenticating(false);
      setLoading(false);

      resetRewards();
    }

    window.addEventListener(
      "esds:wallet-disconnected",
      handleWalletDisconnected
    );

    return () => {
      window.removeEventListener(
        "esds:wallet-disconnected",
        handleWalletDisconnected
      );
    };
  }, [resetRewards]);

  // --------------------------------------------------
  // REWARDS AUTH EVENT
  // --------------------------------------------------

  useEffect(() => {
    function handleRewardsAuth(event: Event) {
      const customEvent =
        event as CustomEvent<RewardsAuthEvent>;

      const authData = customEvent.detail;

      if (!authData) return;

      if (
        authData.authenticated &&
        authData.address
      ) {
        setAuthenticated(true);
        setWallet(authData.address);

        authenticatedAddressRef.current =
          authData.address.toLowerCase();

        void loadRewards();

        return;
      }

      requestIdRef.current += 1;

      authenticatedAddressRef.current = "";

      setAuthenticated(false);
      setWallet(null);

      resetRewards();

      setLoading(false);
    }

    window.addEventListener(
      "esds:rewards-auth-changed",
      handleRewardsAuth
    );

    return () => {
      window.removeEventListener(
        "esds:rewards-auth-changed",
        handleRewardsAuth
      );
    };
  }, [loadRewards, resetRewards]);

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <main
      className="
        min-h-screen
        w-full
        space-y-6
        bg-slate-50
        text-slate-900
        transition-colors
        duration-300
        dark:bg-[#0b0e14]
        dark:text-slate-100
      "
    >
      {/* Header */}
      <RewardsHeader />

      {/* Rewards Content */}
      <div className="space-y-6 px-3 pb-8 sm:px-5 lg:px-6">

        {/* Wallet Not Connected */}
        {!isConnected && !loading && (
          <div
            className="
              rounded-xl
              border
              border-blue-500/20
              bg-blue-50
              p-4
              dark:bg-[#131823]
            "
          >
            <p className="text-sm font-medium text-blue-900 dark:text-slate-200">
              Connect your wallet to access Rewards.
            </p>

            <p className="mt-1 text-sm text-blue-700 dark:text-slate-400">
              Connect your wallet from the Navbar to
              authenticate your Quest account.
            </p>
          </div>
        )}

        {/* Authentication in Progress */}
        {authenticating && (
          <div
            className="
              rounded-xl
              border
              border-blue-500/20
              bg-blue-50
              p-4
              dark:bg-[#131823]
            "
          >
            <p className="text-sm font-medium text-blue-900 dark:text-slate-200">
              Waiting for wallet authentication...
            </p>

            <p className="mt-1 text-sm text-blue-700 dark:text-slate-400">
              Please approve the signature request in
              your wallet to access Quest.
            </p>
          </div>
        )}

        {/* Authenticated Wallet */}
        {authenticated && wallet && (
          <div
            className="
              rounded-xl
              border
              border-slate-200
              bg-white
              px-4
              py-3
              dark:border-slate-800/60
              dark:bg-[#131823]
            "
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Quest wallet
              </span>

              <span className="font-mono text-xs text-slate-800 dark:text-slate-200 sm:text-sm">
                {wallet.slice(0, 6)}...
                {wallet.slice(-4)}
              </span>
            </div>
          </div>
        )}

        {/* Daily Check-in */}
        <RewardsCheckIn
          authenticated={authenticated}
          wallet={wallet}
          onClaimed={() => void loadRewards()}
        />

        {/* Loading */}
        {loading && (
          <div
            className="
              rounded-xl
              border
              border-slate-200
              bg-white
              p-4
              text-sm
              text-slate-500
              dark:border-slate-800/60
              dark:bg-[#131823]
              dark:text-slate-400
            "
          >
            Loading your quest data...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div
            className="
              flex
              flex-wrap
              items-center
              justify-between
              gap-3
              rounded-xl
              border
              border-red-500/20
              bg-red-50
              p-4
              dark:bg-red-500/5
            "
          >
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => {
                if (address && isConnected) {
                  void authenticateRewards(address);
                } else {
                  void loadRewards();
                }
              }}
              className="
                rounded-lg
                border
                border-slate-200
                bg-white
                px-3
                py-1.5
                text-xs
                font-semibold
                text-slate-700
                transition-colors
                hover:bg-slate-100
                dark:border-slate-800/60
                dark:bg-[#131823]
                dark:text-slate-300
                dark:hover:bg-[#1a2130]
              "
            >
              Try Again
            </button>
          </div>
        )}

        {/* XP Overview */}
        <RewardsOverview summary={summary} />

        {/* Level Progress */}
        <RewardsLevel summary={summary} />

        {/* Badges */}
        <RewardsBadge achievements={achievements} />

        {/* History and Leaderboard */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <RewardsHistory history={history} />

          <RewardsLeaderboard />
        </div>
      </div>
    </main>
  );
}