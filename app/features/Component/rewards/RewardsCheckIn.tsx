"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  CalendarCheck,
  Check,
  Gift,
  Lock,
  Sparkles,
  Flame,
  Loader2,
  ChevronDown,
} from "lucide-react";

// ==================================================
// TYPES
// ==================================================

interface CheckInRecord {
  checkin_date: string;
  day_number: number;
  xp_amount: number;
}

interface CheckInStatus {
  success: boolean;
  authenticated: boolean;
  today: string;
  todayClaimed: boolean;
  currentDay: number;
  nextDay: number;
  cycleCompleted: boolean;
  claimedDays: number[];
  records: CheckInRecord[];
}

interface ClaimResult {
  success: boolean;
  message?: string;
  reward?: {
    day: number;
    xp_earned: number;
    total_xp: number;
    cycle_completed: boolean;
  };
}

interface Props {
  authenticated: boolean;
  wallet: string | null;
  onClaimed?: () => void;
}

// ==================================================
// REWARDS
// ==================================================

const rewards = [
  10, 15, 20, 25, 30, 40, 100,
  20, 25, 30, 35, 40, 50, 75,
  150, 25, 30, 35, 40, 45, 50,
  60, 75, 80, 90, 100, 110, 125,
  150, 300,
];

const milestoneDays = [7, 15, 30];

// ==================================================
// API HELPER
// ==================================================

async function readApiResponse<T>(
  response: Response
): Promise<T> {
  const text = await response.text();

  if (!text) {
    throw new Error(
      `Empty API response (${response.status}).`
    );
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    console.error(
      "Check-in API returned invalid JSON:",
      response.url,
      text.slice(0, 300)
    );

    throw new Error(
      `Invalid API response (${response.status}).`
    );
  }
}

// ==================================================
// COMPONENT
// ==================================================

export function RewardsCheckIn({
  authenticated,
  wallet,
  onClaimed,
}: Props) {
  const [status, setStatus] =
    useState<CheckInStatus | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [claiming, setClaiming] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [messageType, setMessageType] =
    useState<"success" | "error" | "">("");

  // Default open so mobile users immediately see check-in.
  const [isOpen, setIsOpen] = useState(true);

  const requestIdRef = useRef(0);

  const previousWalletRef = useRef("");

  const mountedRef = useRef(false);

  // ==================================================
  // LOAD CHECK-IN STATUS
  // ==================================================

  const loadStatus = useCallback(
    async (showLoading = true) => {
      const requestId =
        ++requestIdRef.current;

      if (!authenticated || !wallet) {
        setStatus(null);
        setLoading(false);
        setMessage("");
        setMessageType("");
        return;
      }

      try {
        if (showLoading) {
          setLoading(true);
        }

        setMessage("");
        setMessageType("");

        const response = await fetch(
          "/api/rewards/check-in",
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
          await readApiResponse<CheckInStatus>(
            response
          );

        if (
          requestId !== requestIdRef.current
        ) {
          return;
        }

        if (
          !response.ok ||
          result.success !== true
        ) {
          throw new Error(
            (
              result as CheckInStatus & {
                message?: string;
              }
            ).message ||
              "Failed to load daily check-in."
          );
        }

        if (!result.authenticated) {
          setStatus(null);

          throw new Error(
            "Rewards session expired. Please reconnect your wallet from Quest."
          );
        }

        setStatus(result);

        // Automatically reveal the check-in panel
        // after status has loaded successfully.
        setIsOpen(true);

      } catch (error) {
        if (
          requestId !== requestIdRef.current
        ) {
          return;
        }

        console.error(
          "CHECK-IN STATUS ERROR:",
          error
        );

        setStatus(null);

        setMessage(
          error instanceof Error
            ? error.message
            : "Failed to load daily check-in."
        );

        setMessageType("error");

      } finally {
        if (
          requestId === requestIdRef.current
        ) {
          setLoading(false);
        }
      }
    },
    [authenticated, wallet]
  );

  // ==================================================
  // SYNC WALLET / AUTH STATUS
  // ==================================================

  useEffect(() => {
    mountedRef.current = true;

    const normalizedWallet =
      wallet?.toLowerCase() ?? "";

    const walletChanged =
      previousWalletRef.current !==
      normalizedWallet;

    if (walletChanged) {
      previousWalletRef.current =
        normalizedWallet;

      setStatus(null);
      setMessage("");
      setMessageType("");

      // Open panel automatically for a new wallet.
      setIsOpen(true);
    }

    if (!authenticated || !wallet) {
      requestIdRef.current += 1;

      setStatus(null);
      setLoading(false);
      setClaiming(false);

      return;
    }

    void loadStatus(true);

    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
    };
  }, [
    authenticated,
    wallet,
    loadStatus,
  ]);

  // ==================================================
  // CLAIM DAILY REWARD
  // ==================================================

  const claimReward = async () => {
    if (
      !authenticated ||
      !wallet ||
      claiming ||
      loading ||
      !status ||
      status.todayClaimed
    ) {
      return;
    }

    setClaiming(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(
        "/api/rewards/check-in",
        {
          method: "POST",
          credentials: "include",
          cache: "no-store",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({}),
        }
      );

      const result =
        await readApiResponse<ClaimResult>(
          response
        );

      if (
        !response.ok ||
        result.success !== true
      ) {
        throw new Error(
          result.message ||
            "Unable to claim daily reward."
        );
      }

      const reward = result.reward;

      setMessage(
        reward
          ? `Day ${reward.day} claimed! +${reward.xp_earned} XP${
              reward.cycle_completed
                ? " — 30-day cycle completed!"
                : ""
            }`
          : "Daily reward claimed!"
      );

      setMessageType("success");

      // Refresh check-in data.
      await loadStatus(false);

      // Refresh XP and overview in parent.
      onClaimed?.();

    } catch (error) {
      console.error(
        "CLAIM CHECK-IN ERROR:",
        error
      );

      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to claim reward."
      );

      setMessageType("error");

    } finally {
      setClaiming(false);
    }
  };

  // ==================================================
  // NOT AUTHENTICATED
  // ==================================================

  if (!authenticated || !wallet) {
    return (
      <section
        className="
          rounded-xl
          border border-slate-200
          bg-white
          p-3
          dark:border-slate-800/60
          dark:bg-[#131823]
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-lg
              bg-blue-500/10
            "
          >
            <CalendarCheck
              className="h-4 w-4 text-blue-500"
            />
          </div>

          <div className="min-w-0">
            <h2
              className="
                text-sm font-semibold
                text-slate-900
                dark:text-white
              "
            >
              Daily Check-in
            </h2>

            <p
              className="
                text-xs text-slate-500
                dark:text-slate-400
              "
            >
              Authenticate your wallet in Quest
              to claim daily XP.
            </p>
          </div>
        </div>
      </section>
    );
  }

  // ==================================================
  // DATA
  // ==================================================

  const currentDay = Math.min(
    30,
    Math.max(1, status?.nextDay ?? 1)
  );

  const claimedDays =
    status?.claimedDays ?? [];

  const todayClaimed =
    status?.todayClaimed ?? false;

  const currentReward =
    rewards[currentDay - 1] ?? 0;

  const progress = todayClaimed
    ? currentDay
    : currentDay - 1;

  // ==================================================
  // UI
  // ==================================================

  return (
    <section
      className="
        overflow-hidden
        rounded-xl
        border border-slate-200
        bg-white
        dark:border-slate-800/60
        dark:bg-[#131823]
      "
    >
      {/* HEADER */}

      <button
        type="button"
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        aria-expanded={isOpen}
        className="
          flex w-full
          items-center justify-between
          gap-3
          p-3
          text-left
          transition
          hover:bg-slate-50
          dark:hover:bg-white/[0.02]
        "
      >
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-lg
              bg-blue-500/10
            "
          >
            <CalendarCheck
              className="h-4 w-4 text-blue-500"
            />
          </div>

          <div className="min-w-0">
            <h2
              className="
                text-sm font-bold
                text-slate-900
                dark:text-white
              "
            >
              Daily Check-in
            </h2>

            <p
              className="
                truncate text-xs
                text-slate-500
                dark:text-slate-400
              "
            >
              {loading
                ? "Loading daily reward..."
                : todayClaimed
                ? "Today's reward claimed"
                : `Day ${currentDay} · +${currentReward} XP available`}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span
            className="
              flex items-center gap-1
              rounded-full
              border border-orange-500/20
              bg-orange-500/10
              px-2.5 py-1
              text-xs font-semibold
              text-orange-500
            "
          >
            <Flame className="h-3.5 w-3.5" />

            {progress}/30
          </span>

          <ChevronDown
            className={`
              h-4 w-4 text-slate-500
              transition-transform duration-200
              ${
                isOpen
                  ? "rotate-180"
                  : ""
              }
            `}
          />
        </div>
      </button>

      {/* CONTENT */}

      {isOpen && (
        <div
          className="
            border-t border-slate-200
            p-3
            dark:border-slate-800/60
          "
        >
          {/* LOADING */}

          {loading && (
            <div
              className="
                flex items-center justify-center
                gap-2 py-6
                text-sm text-slate-500
              "
            >
              <Loader2
                className="h-4 w-4 animate-spin"
              />

              Loading check-in status...
            </div>
          )}

          {/* ERROR / EMPTY STATE */}

          {!loading && !status && (
            <div
              className="
                rounded-lg
                border border-red-500/20
                bg-red-500/5
                p-3
              "
            >
              <p
                className="
                  text-xs text-red-500
                  dark:text-red-400
                "
              >
                {message ||
                  "Unable to load check-in status."}
              </p>

              <button
                type="button"
                onClick={() => void loadStatus(true)}
                className="
                  mt-3 rounded-lg
                  bg-blue-600
                  px-3 py-2
                  text-xs font-semibold
                  text-white
                  hover:bg-blue-700
                "
              >
                Retry
              </button>
            </div>
          )}

          {/* LOADED CONTENT */}

          {!loading && status && (
            <>
              {/* PROGRESS */}

              <div className="mb-4">
                <div
                  className="
                    mb-2 flex items-center
                    justify-between text-xs
                  "
                >
                  <span
                    className="
                      text-slate-500
                      dark:text-slate-400
                    "
                  >
                    Cycle Progress
                  </span>

                  <span
                    className="
                      font-semibold
                      text-slate-700
                      dark:text-slate-200
                    "
                  >
                    {progress}/30 days
                  </span>
                </div>

                <div
                  className="
                    h-1.5 overflow-hidden
                    rounded-full
                    bg-slate-100
                    dark:bg-slate-800
                  "
                >
                  <div
                    className="
                      h-full rounded-full
                      bg-gradient-to-r
                      from-blue-500 to-cyan-400
                      transition-all duration-500
                    "
                    style={{
                      width: `${
                        (progress / 30) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* CALENDAR */}

              <div
                className="
                  mb-3 flex items-center
                  justify-between gap-2
                "
              >
                <p
                  className="
                    text-xs font-semibold
                    text-slate-800
                    dark:text-slate-200
                  "
                >
                  30-Day Rewards
                </p>

                <span
                  className="
                    flex items-center gap-1
                    text-[10px]
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  <Sparkles
                    className="h-3 w-3 text-amber-500"
                  />

                  Bonus milestones
                </span>
              </div>

              <div
                className="
                  grid grid-cols-5 gap-1.5
                  sm:grid-cols-6
                  md:grid-cols-10
                "
              >
                {Array.from(
                  { length: 30 },
                  (_, index) => {
                    const day = index + 1;

                    const claimed =
                      claimedDays.includes(day);

                    const isCurrent =
                      !todayClaimed &&
                      day === currentDay;

                    const isTodayClaimed =
                      todayClaimed &&
                      day === currentDay;

                    const milestone =
                      milestoneDays.includes(day);

                    return (
                      <div
                        key={day}
                        className={`
                          relative flex
                          min-h-[62px]
                          flex-col
                          items-center
                          justify-center
                          rounded-lg
                          border p-1
                          ${
                            claimed ||
                            isTodayClaimed
                              ? `
                                border-emerald-500/30
                                bg-emerald-500/10
                              `
                              : isCurrent
                              ? `
                                border-blue-500
                                bg-blue-500/10
                                ring-1 ring-blue-500/20
                              `
                              : `
                                border-slate-200
                                bg-slate-50
                                dark:border-slate-800
                                dark:bg-[#0b0e14]
                              `
                          }
                          ${
                            milestone
                              ? "ring-1 ring-amber-500/20"
                              : ""
                          }
                        `}
                      >
                        {milestone && (
                          <Gift
                            className="
                              absolute right-1 top-1
                              h-2.5 w-2.5
                              text-amber-500
                            "
                          />
                        )}

                        <span
                          className="
                            text-[9px] font-medium
                            text-slate-500
                            dark:text-slate-400
                          "
                        >
                          DAY
                        </span>

                        <span
                          className="
                            text-sm font-bold
                            text-slate-900
                            dark:text-white
                          "
                        >
                          {day}
                        </span>

                        {claimed ||
                        isTodayClaimed ? (
                          <Check
                            className="
                              h-3 w-3
                              text-emerald-500
                            "
                          />
                        ) : isCurrent ? (
                          <Sparkles
                            className="
                              h-3 w-3
                              text-blue-500
                            "
                          />
                        ) : (
                          <Lock
                            className="
                              h-2.5 w-2.5
                              text-slate-400
                            "
                          />
                        )}

                        <span
                          className={`
                            text-[9px]
                            font-semibold
                            ${
                              milestone
                                ? "text-amber-500"
                                : `
                                  text-slate-500
                                  dark:text-slate-400
                                `
                            }
                          `}
                        >
                          {rewards[index]} XP
                        </span>
                      </div>
                    );
                  }
                )}
              </div>

              {/* CLAIM */}

              <div
                className="
                  mt-4 flex flex-col
                  gap-3
                  rounded-lg
                  border border-blue-500/20
                  bg-blue-500/5
                  p-3
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  dark:bg-blue-500/[0.04]
                "
              >
                <div>
                  <p
                    className="
                      text-xs text-slate-500
                      dark:text-slate-400
                    "
                  >
                    {todayClaimed
                      ? "Today's reward"
                      : `Day ${currentDay} Reward`}
                  </p>

                  <div
                    className="
                      mt-1 flex items-center gap-2
                    "
                  >
                    <Gift
                      className="h-4 w-4 text-amber-500"
                    />

                    <span
                      className="
                        text-xl font-bold
                        text-slate-900
                        dark:text-white
                      "
                    >
                      +{currentReward} XP
                    </span>
                  </div>

                  {milestoneDays.includes(
                    currentDay
                  ) &&
                    !todayClaimed && (
                      <p
                        className="
                          mt-1 text-[10px]
                          font-medium text-amber-500
                        "
                      >
                        Milestone Bonus!
                      </p>
                    )}
                </div>

                <button
                  type="button"
                  disabled={
                    loading ||
                    claiming ||
                    todayClaimed ||
                    !status
                  }
                  onClick={claimReward}
                  className="
                    flex w-full
                    min-h-[46px]
                    items-center justify-center
                    gap-2
                    rounded-lg
                    bg-blue-600
                    px-4 py-3
                    text-sm font-semibold
                    text-white
                    transition
                    hover:bg-blue-700
                    active:scale-[0.98]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    sm:w-auto
                    sm:min-w-[150px]
                  "
                >
                  {claiming ? (
                    <>
                      <Loader2
                        className="
                          h-4 w-4 animate-spin
                        "
                      />

                      Claiming...
                    </>
                  ) : todayClaimed ? (
                    <>
                      <Check className="h-4 w-4" />

                      Claimed Today
                    </>
                  ) : (
                    <>
                      <Gift className="h-4 w-4" />

                      Claim Reward
                    </>
                  )}
                </button>
              </div>
            </>
          )}

          {/* MESSAGE */}

          {message && (
            <div
              className={`
                mt-3 rounded-lg
                border p-2.5 text-xs
                ${
                  messageType === "success"
                    ? `
                      border-emerald-500/20
                      bg-emerald-500/10
                      text-emerald-600
                      dark:text-emerald-400
                    `
                    : `
                      border-red-500/20
                      bg-red-500/10
                      text-red-600
                      dark:text-red-400
                    `
                }
              `}
            >
              {message}
            </div>
          )}

          {/* FOOTER */}

          {!loading && status && (
            <p
              className="
                mt-3 text-center
                text-[10px]
                text-slate-500
                dark:text-slate-400
              "
            >
              Miss a day? Your streak resets
              to Day 1. Complete Day 30 to
              start a new cycle.
            </p>
          )}
        </div>
      )}
    </section>
  );
}