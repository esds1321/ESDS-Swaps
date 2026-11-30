
import { NextRequest, NextResponse } from "next/server";

import {
  REWARDS_COOKIE_NAME,
  verifySession,
} from "@/lib/rewards/auth";

import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type UserReward = {
  wallet_address: string;
  total_xp: number | null;
  level: number | null;
  updated_at: string | null;
};

function normalizeAddress(address?: string | null): string {
  return (address ?? "").trim().toLowerCase();
}

function normalizeXP(value: unknown): number {
  const xp = Number(value ?? 0);

  return Number.isFinite(xp) ? xp : 0;
}

function normalizeLevel(value: unknown): number {
  const level = Number(value ?? 1);

  return Number.isFinite(level) && level >= 1
    ? level
    : 1;
}

/**
 * Ranking rules:
 *
 * 1. Higher XP ranks first.
 * 2. If XP is equal, earlier updated_at ranks first.
 * 3. If updated_at is equal, wallet address alphabetically.
 *
 * This sorting rule is shared by:
 * - Public leaderboard
 * - summary.rank
 * - Current user's rank
 */
function compareUsers(
  a: UserReward,
  b: UserReward
): number {
  const xpA = normalizeXP(a.total_xp);
  const xpB = normalizeXP(b.total_xp);

  // Higher XP first
  if (xpA !== xpB) {
    return xpB - xpA;
  }

  // Earlier updated_at first
  const timeA = a.updated_at
    ? new Date(a.updated_at).getTime()
    : Number.MAX_SAFE_INTEGER;

  const timeB = b.updated_at
    ? new Date(b.updated_at).getTime()
    : Number.MAX_SAFE_INTEGER;

  if (timeA !== timeB) {
    return timeA - timeB;
  }

  // Stable final tie-breaker
  return normalizeAddress(a.wallet_address).localeCompare(
    normalizeAddress(b.wallet_address)
  );
}

export async function GET(request: NextRequest) {
  try {
    // --------------------------------------------------
    // 1. VERIFY REWARDS SESSION
    // --------------------------------------------------

    const token = request.cookies.get(
      REWARDS_COOKIE_NAME
    )?.value;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
          message: "Wallet not connected",
        },
        { status: 401 }
      );
    }

    const session = verifySession(token);

    if (!session) {
      const response = NextResponse.json(
        {
          success: false,
          authenticated: false,
          message: "Session expired",
        },
        { status: 401 }
      );

      response.cookies.delete(REWARDS_COOKIE_NAME);

      return response;
    }

    const wallet = normalizeAddress(session.address);

    // --------------------------------------------------
    // 2. LOAD CURRENT USER DATA
    // --------------------------------------------------

    const [
      rewardsResult,
      historyResult,
      achievementsResult,
      allRewardsResult,
    participantsResult,
    ] = await Promise.all([
      // Current wallet XP
      supabaseAdmin
        .from("user_rewards")
        .select(
          "wallet_address,total_xp,level,updated_at"
        )
        .ilike("wallet_address", wallet)
        .maybeSingle(),

      // XP history
      supabaseAdmin
        .from("reward_transactions")
        .select(
          "id,wallet_address,transaction_hash,chain_id,reward_type,xp_amount,description,created_at"
        )
        .ilike("wallet_address", wallet)
        .order("created_at", { ascending: false })
        .limit(50),

      // Achievements
      supabaseAdmin
        .from("user_achievements")
        .select(
          "id,achievement_id,unlocked_at"
        )
        .ilike("wallet_address", wallet)
        .order("unlocked_at", { ascending: false }),

      // All users with XP for ranking
      supabaseAdmin
        .from("user_rewards")
        .select(
          "wallet_address,total_xp,level,updated_at"
        )
        .gt("total_xp", 0),

      // Total participants
      supabaseAdmin
        .from("user_rewards")
        .select("wallet_address", {
          count: "exact",
          head: true,
        })
        .gt("total_xp", 0),
    ]);

    // --------------------------------------------------
    // 3. CHECK DATABASE ERRORS
    // --------------------------------------------------

    const errors = [
      rewardsResult.error,
      historyResult.error,
      achievementsResult.error,
      allRewardsResult.error,
      participantsResult.error,
    ].filter(Boolean);

    if (errors.length > 0) {
      console.error(
        "REWARDS DATA QUERY ERROR:",
        errors
      );

      return NextResponse.json(
        {
          success: false,
          message: "Failed to load rewards data",
        },
        { status: 500 }
      );
    }

    // --------------------------------------------------
    // 4. CURRENT USER SUMMARY
    // --------------------------------------------------

    const rewards = rewardsResult.data;

    const totalXP = normalizeXP(
      rewards?.total_xp
    );

    const level = normalizeLevel(
      rewards?.level
    );

    // --------------------------------------------------
    // 5. NORMALIZE ALL USERS
    // --------------------------------------------------

    const allUsers: UserReward[] = (
      allRewardsResult.data ?? []
    ).map((user) => ({
      wallet_address: normalizeAddress(
        user.wallet_address
      ),
      total_xp: normalizeXP(user.total_xp),
      level: normalizeLevel(user.level),
      updated_at: user.updated_at ?? null,
    }));

    // --------------------------------------------------
    // 6. SORT PUBLIC RANKING
    // --------------------------------------------------

    allUsers.sort(compareUsers);

    // Assign actual ranking
    const rankedUsers = allUsers.map(
      (user, index) => ({
        ...user,
        rank: index + 1,
      })
    );

    // --------------------------------------------------
    // 7. GET CURRENT USER ACTUAL RANK
    // --------------------------------------------------

    const currentUser = rankedUsers.find(
      (user) =>
        normalizeAddress(user.wallet_address) ===
        wallet
    );

    const rank: number | null =
      currentUser?.rank ?? null;

    // --------------------------------------------------
    // 8. PUBLIC TOP 10
    // --------------------------------------------------

    const top10 = rankedUsers
      .slice(0, 10)
      .map((user) => ({
        rank: user.rank,
        address: user.wallet_address,
        xp: normalizeXP(user.total_xp),
        level: normalizeLevel(user.level),

        // This is based on the verified session wallet.
        isCurrentUser:
          normalizeAddress(user.wallet_address) ===
          wallet,
      }));

    // --------------------------------------------------
    // 9. INCLUDE CURRENT USER IF OUTSIDE TOP 10
    // --------------------------------------------------

    const currentUserInTop10 = top10.some(
      (user) => user.isCurrentUser
    );

    const leaderboard = [...top10];

    if (
      currentUser &&
      !currentUserInTop10
    ) {
      leaderboard.push({
        rank: currentUser.rank,
        address: currentUser.wallet_address,
        xp: normalizeXP(currentUser.total_xp),
        level: normalizeLevel(currentUser.level),
        isCurrentUser: true,
      });
    }

    // --------------------------------------------------
    // 10. RETURN RESPONSE
    // --------------------------------------------------

    return NextResponse.json(
      {
        success: true,
        authenticated: true,
        wallet,

        summary: {
          totalXP,
          level,

          achievementsUnlocked:
            achievementsResult.data?.length ?? 0,

          // Must match actual ranking order.
          rank,

          participants:
            participantsResult.count ?? 0,
        },

        history:
          historyResult.data ?? [],

        achievements:
          achievementsResult.data ?? [],

        leaderboard,
      },
      {
        headers: {
          "Cache-Control":
            "private, no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error(
      "REWARDS DATA ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
