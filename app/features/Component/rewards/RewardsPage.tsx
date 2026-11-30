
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

  // --------------------------------------------------
  // REQUEST / AUTH REFERENCES
  // --------------------------------------------------

  const requestIdRef = useRef(0);

  const authAttemptRef = useRef(0);

  const processingAddressRef = useRef("");

  const authenticatedAddressRef = useRef("");

  const activeWalletRef = useRef("");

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
  // CHECK CURRENT WALLET
  // --------------------------------------------------

  const isCurrentWallet = useCallback(
    (walletAddress: string) => {
      return (
        activeWalletRef.current !== "" &&
        activeWalletRef.current ===
          walletAddress.toLowerCase()
      );
    },
    []
  );

  // --------------------------------------------------
  // CHECK SESSION
  // --------------------------------------------------

  const checkRewardsSession = useCallback(
    async (
      walletAddress: string
    ): Promise<boolean> => {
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

  const loadRewards = useCallback(
    async (expectedWallet?: string) => {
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
            headers: {
              Accept: "application/json",
            },
          }
        );

        const result =
          await readApiResponse<RewardsData>(response);

        // Ignore outdated requests.
        if (
          currentRequest !== requestIdRef.current ||
          !mountedRef.current
        ) {
          return;
        }

        // Ignore responses belonging to another wallet.
        if (
          expectedWallet &&
          !isCurrentWallet(expectedWallet)
        ) {
          return;
        }

        if (
          !response.ok ||
          result.success !== true
        ) {
          throw new Error(
            "Failed to load Rewards data."
          );
        }

        // No authenticated session.
        if (result.authenticated !== true) {
          setAuthenticated(false);
          setWallet(null);

          authenticatedAddressRef.current = "";

          resetRewards();

          return;
        }

        // Validate API wallet against active wallet.
        if (
          !result.wallet ||
          typeof result.wallet !== "string"
        ) {
          throw new Error(
            "Rewards API did not return a valid wallet."
          );
        }

        if (
          expectedWallet &&
          result.wallet.toLowerCase() !==
            expectedWallet.toLowerCase()
        ) {
          throw new Error(
            "Rewards session wallet does not match the connected wallet."
          );
        }

        // Only accept data belonging to the active wallet.
        if (
          expectedWallet &&
          !isCurrentWallet(expectedWallet)
        ) {
          return;
        }

        setAuthenticated(true);

        setWallet(result.wallet);

        authenticatedAddressRef.current =
          result.wallet.toLowerCase();

        setSummary(
          result.summary ?? emptySummary
        );

        setHistory(
          result.history ?? []
        );

        setAchievements(
          result.achievements ?? []
        );
      } catch (err) {
        if (
          currentRequest !== requestIdRef.current ||
          !mountedRef.current
        ) {
          return;
        }

        if (
          expectedWallet &&
          !isCurrentWallet(expectedWallet)
        ) {
          return;
        }

        console.error(
          "REWARDS DATA ERROR:",
          err
        );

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
    },
    [
      isCurrentWallet,
      resetRewards,
    ]
  );

  // --------------------------------------------------
  // AUTHENTICATE QUEST
  // --------------------------------------------------

  const authenticateRewards = useCallback(
    async (walletAddress: string) => {
      const normalizedAddress =
        walletAddress.toLowerCase();

      // Prevent duplicate authentication.
      if (
        processingAddressRef.current ===
        normalizedAddress
      ) {
        return;
      }

      // Create authentication attempt.
      const attemptId =
        ++authAttemptRef.current;

      processingAddressRef.current =
        normalizedAddress;

      const isAttemptValid = () => {
        return (
          mountedRef.current &&
          authAttemptRef.current === attemptId &&
          activeWalletRef.current ===
            normalizedAddress
        );
      };

      try {
        setAuthenticating(true);
        setLoading(true);
        setError("");

        console.log(
          "[Quest Auth] Checking existing session..."
        );

        // 1. Check existing session.
        const existingSession =
          await checkRewardsSession(walletAddress);

        if (!isAttemptValid()) return;

        if (existingSession) {
          console.log(
            "[Quest Auth] Existing session found."
          );

          setAuthenticated(true);
          setWallet(walletAddress);

          authenticatedAddressRef.current =
            normalizedAddress;

          await loadRewards(walletAddress);

          if (!isAttemptValid()) return;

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

          if (!isAttemptValid()) return;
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

        if (!isAttemptValid()) return;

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

        // 4. Request wallet signature.
        const signature =
          await signMessageAsync({
            message: nonceData.message,
          });

        if (!isAttemptValid()) return;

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

        if (!isAttemptValid()) return;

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

        if (!isAttemptValid()) return;

        if (!confirmed) {
          throw new Error(
            "Signature was verified, but Rewards session was not created."
          );
        }

        // 7. Set authenticated wallet.
        setAuthenticated(true);
        setWallet(walletAddress);

        authenticatedAddressRef.current =
          normalizedAddress;

        // 8. Load rewards belonging to this wallet.
        await loadRewards(walletAddress);

        if (!isAttemptValid()) return;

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
        // Ignore errors from outdated authentication.
        if (!isAttemptValid()) return;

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
        // Do not modify a newer wallet's state.
        if (
          processingAddressRef.current ===
          normalizedAddress
        ) {
          processingAddressRef.current = "";
        }

        if (isAttemptValid()) {
          setAuthenticating(false);
          setLoading(false);
        }
      }
    },
    [
      chain?.id,
      checkRewardsSession,
      loadRewards,
      resetRewards,
      signMessageAsync,
      switchChainAsync,
    ]
  );

  // --------------------------------------------------
  // COMPONENT MOUNT
  // --------------------------------------------------

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      requestIdRef.current += 1;
      authAttemptRef.current += 1;

      activeWalletRef.current = "";
      authenticatedAddressRef.current = "";
      processingAddressRef.current = "";
    };
  }, []);

  // --------------------------------------------------
  // WALLET CONNECTION / CHANGE
  // --------------------------------------------------

  useEffect(() => {
    if (!isConnected || !address) {
      activeWalletRef.current = "";

      authAttemptRef.current += 1;
      requestIdRef.current += 1;

      authenticatedAddressRef.current = "";
      processingAddressRef.current = "";

      setAuthenticated(false);
      setWallet(null);

      setAuthenticating(false);
      setLoading(false);

      resetRewards();

      return;
    }

    const normalizedAddress =
      address.toLowerCase();

    const previousWallet =
      activeWalletRef.current;

    // Wallet changed.
    if (
      previousWallet !== normalizedAddress
    ) {
      activeWalletRef.current =
        normalizedAddress;

      authAttemptRef.current += 1;
      requestIdRef.current += 1;

      authenticatedAddressRef.current = "";

      processingAddressRef.current = "";

      setAuthenticated(false);
      setWallet(null);

      setAuthenticating(false);

      resetRewards();

      setLoading(true);
    }

    // Already authenticated with this wallet.
    if (
      authenticatedAddressRef.current ===
      normalizedAddress
    ) {
      return;
    }

    // Prevent duplicate authentication.
    if (
      processingAddressRef.current ===
      normalizedAddress
    ) {
      return;
    }

    // Authenticate inside Rewards.
    void authenticateRewards(address);
  }, [
    address,
    isConnected,
    authenticateRewards,
    resetRewards,
  ]);

  // --------------------------------------------------
  // WALLET DISCONNECT EVENT
  // --------------------------------------------------

  useEffect(() => {
    function handleWalletDisconnected() {
      activeWalletRef.current = "";

      authAttemptRef.current += 1;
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
        const eventWallet =
          authData.address.toLowerCase();

        // Never accept another wallet's auth event.
        if (
          !isConnected ||
          !address ||
          address.toLowerCase() !== eventWallet
        ) {
          return;
        }

        activeWalletRef.current = eventWallet;

        authAttemptRef.current += 1;

        authenticatedAddressRef.current =
          eventWallet;

        setAuthenticated(true);
        setWallet(authData.address);

        void loadRewards(authData.address);

        return;
      }

      activeWalletRef.current = "";

      authAttemptRef.current += 1;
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
      "esds:rewards-auth-changed",
      handleRewardsAuth
    );

    return () => {
      window.removeEventListener(
        "esds:rewards-auth-changed",
        handleRewardsAuth
      );
    };
  }, [
    address,
    isConnected,
    isCurrentWallet,
    loadRewards,
    resetRewards,
  ]);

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
        {authenticated &&
          wallet &&
          isConnected &&
          address &&
          wallet.toLowerCase() ===
            address.toLowerCase() && (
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
          authenticated={
            authenticated &&
            isConnected &&
            !!address &&
            !!wallet &&
            wallet.toLowerCase() ===
              address.toLowerCase()
          }
          wallet={
            authenticated &&
            isConnected &&
            address &&
            wallet &&
            wallet.toLowerCase() ===
              address.toLowerCase()
              ? wallet
              : null
          }
          onClaimed={() => {
            if (
              authenticated &&
              wallet &&
              isCurrentWallet(wallet)
            ) {
              void loadRewards(wallet);
            }
          }}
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
        <RewardsBadge
          achievements={achievements}
        />

        {/* History and Leaderboard */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <RewardsHistory history={history} />

          <RewardsLeaderboard
            authenticated={
              authenticated &&
              isConnected &&
              !!address &&
              !!wallet &&
              wallet.toLowerCase() ===
                address.toLowerCase()
            }
            wallet={
              authenticated &&
              isConnected &&
              address &&
              wallet &&
              wallet.toLowerCase() ===
                address.toLowerCase()
                ? wallet
                : null
            }
          />
        </div>
      </div>
    </main>
  );
}
