import { NextRequest, NextResponse } from "next/server";

import {
  REWARDS_COOKIE_NAME,
  verifySession,
} from "@/lib/rewards/auth";

import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(REWARDS_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, authenticated: false, message: "Wallet not connected" },
        { status: 401 }
      );
    }

    const session = verifySession(token);

    if (!session) {
      const response = NextResponse.json(
        { success: false, authenticated: false, message: "Session expired" },
        { status: 401 }
      );

      response.cookies.delete(REWARDS_COOKIE_NAME);
      return response;
    }

    const wallet = session.address.toLowerCase();

    const [
      rewardsResult,
      historyResult,
      achievementsResult,
      leaderboardResult,
      participantsResult,
    ] = await Promise.all([
      supabaseAdmin
        .from("user_rewards")
        .select("wallet_address,total_xp,level,updated_at")
        .eq("wallet_address", wallet)
        .maybeSingle(),

      supabaseAdmin
        .from("reward_transactions")
        .select("id,wallet_address,transaction_hash,chain_id,reward_type,xp_amount,description,created_at")
        .eq("wallet_address", wallet)
        .order("created_at", { ascending: false })
        .limit(50),

      supabaseAdmin
        .from("user_achievements")
        .select("id,achievement_id,unlocked_at")
        .eq("wallet_address", wallet)
        .order("unlocked_at", { ascending: false }),

      supabaseAdmin
        .from("user_rewards")
        .select("wallet_address,total_xp,level")
        .gt("total_xp", 0)
        .order("total_xp", { ascending: false })
        .order("updated_at", { ascending: true })
        .limit(10),

      supabaseAdmin
        .from("user_rewards")
        .select("wallet_address", { count: "exact", head: true })
        .gt("total_xp", 0),
    ]);

    const errors = [
      rewardsResult.error,
      historyResult.error,
      achievementsResult.error,
      leaderboardResult.error,
      participantsResult.error,
    ].filter(Boolean);

    if (errors.length > 0) {
      console.error("REWARDS DATA QUERY ERROR:", errors);

      return NextResponse.json(
        { success: false, message: "Failed to load rewards data" },
        { status: 500 }
      );
    }

    const rewards = rewardsResult.data;
    const totalXP = Number(rewards?.total_xp ?? 0);
    const level = Number(rewards?.level ?? 1);

    let rank: number | null = null;

    if (rewards && totalXP > 0) {
      const { count, error } = await supabaseAdmin
        .from("user_rewards")
        .select("wallet_address", { count: "exact", head: true })
        .gt("total_xp", totalXP);

      if (error) {
        console.error("REWARDS RANK ERROR:", error);
        return NextResponse.json(
          { success: false, message: "Failed to calculate ranking" },
          { status: 500 }
        );
      }

      rank = (count ?? 0) + 1;
    }

    return NextResponse.json(
      {
        success: true,
        authenticated: true,
        wallet,
        summary: {
          totalXP,
          level,
          achievementsUnlocked: achievementsResult.data?.length ?? 0,
          rank,
          participants: participantsResult.count ?? 0,
        },
        history: historyResult.data ?? [],
        achievements: achievementsResult.data ?? [],
        leaderboard: leaderboardResult.data ?? [],
      },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("REWARDS DATA ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
