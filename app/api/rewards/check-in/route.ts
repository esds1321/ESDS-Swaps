import { NextRequest, NextResponse } from "next/server";

import {
  REWARDS_COOKIE_NAME,
  verifySession,
} from "@/lib/rewards/auth";

import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_CHECKIN_RECORDS = 60;

function getUTCDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayUTC(): string {
  const yesterday = new Date(`${getUTCDate()}T00:00:00.000Z`);

  yesterday.setUTCDate(yesterday.getUTCDate() - 1);

  return yesterday.toISOString().slice(0, 10);
}

/**
 * Determine the next check-in day.
 *
 * Rules:
 * - First check-in = Day 1
 * - Consecutive day = previous day + 1
 * - Day 30 loops to Day 1
 * - Missing a day resets to Day 1
 */
function getNextDay(
  lastDate: string | null,
  lastDay: number | null
): number {
  if (!lastDate || lastDay === null) {
    return 1;
  }

  if (lastDate !== getYesterdayUTC()) {
    return 1;
  }

  if (lastDay >= 30) {
    return 1;
  }

  return lastDay + 1;
}

/**
 * Authenticate Rewards session.
 */
async function authenticate(
  request: NextRequest
): Promise<string | null> {
  const token = request.cookies.get(REWARDS_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const session = verifySession(token);

  if (!session?.address) {
    return null;
  }

  return session.address.toLowerCase();
}

/**
 * Get check-in records belonging to the active 30-day cycle.
 *
 * Records must be consecutive in both:
 * - Calendar date
 * - Day number
 *
 * Old cycles are never mixed with the current cycle.
 */
function getCurrentCycleClaimedDays(
  records: Array<{
    checkin_date: string;
    day_number: number;
    xp_amount: number;
  }>,
  today: string,
  todayClaimed: boolean
): number[] {
  if (records.length === 0) {
    return [];
  }

  const latest = records[0];

  if (!latest) {
    return [];
  }

  // The user completed Day 30 yesterday.
  // Today starts a new cycle at Day 1.
  if (
    !todayClaimed &&
    latest.day_number === 30 &&
    latest.checkin_date === getYesterdayUTC()
  ) {
    return [];
  }

  // The latest check-in must belong to today or yesterday.
  const activeDate = todayClaimed ? today : getYesterdayUTC();

  if (latest.checkin_date !== activeDate) {
    return [];
  }

  const claimedDays: number[] = [];

  let expectedDate = latest.checkin_date;
  let expectedDay = latest.day_number;

  for (const record of records) {
    if (
      record.checkin_date !== expectedDate ||
      record.day_number !== expectedDay
    ) {
      break;
    }

    claimedDays.push(record.day_number);

    // Day 1 is the beginning of the current cycle.
    if (expectedDay === 1) {
      break;
    }

    const previousDate = new Date(
      `${expectedDate}T00:00:00.000Z`
    );

    previousDate.setUTCDate(
      previousDate.getUTCDate() - 1
    );

    expectedDate = previousDate
      .toISOString()
      .slice(0, 10);

    expectedDay -= 1;
  }

  return claimedDays;
}

// ============================================================
// GET: Check-in status
// ============================================================

export async function GET(request: NextRequest) {
  try {
    const wallet = await authenticate(request);

    if (!wallet) {
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
          message: "Wallet authentication required",
        },
        { status: 401 }
      );
    }

    const today = getUTCDate();

    const { data, error } = await supabaseAdmin
      .from("daily_checkins")
      .select("checkin_date,day_number,xp_amount")
      .eq("wallet_address", wallet)
      .order("checkin_date", { ascending: false })
      .limit(MAX_CHECKIN_RECORDS);

    if (error) {
      console.error("DAILY CHECK-IN GET ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to load check-in status",
        },
        { status: 500 }
      );
    }

    const records = data ?? [];
    const latest = records[0] ?? null;

    const todayRecord = records.find(
      (record) => record.checkin_date === today
    );

    const todayClaimed = Boolean(todayRecord);

    const nextDay = todayClaimed
      ? todayRecord?.day_number
      : getNextDay(
          latest?.checkin_date ?? null,
          latest?.day_number ?? null
        );

    const claimedDays = getCurrentCycleClaimedDays(
      records,
      today,
      todayClaimed
    );

    const currentDay = todayClaimed
      ? todayRecord?.day_number ?? nextDay
      : nextDay;

    const cycleCompleted =
      todayClaimed && todayRecord?.day_number === 30;

    return NextResponse.json(
      {
        success: true,
        authenticated: true,
        wallet,

        today,

        todayClaimed,

        currentDay,

        nextDay,

        cycleCompleted,

        claimedDays,

        todayReward: todayRecord?.xp_amount ?? null,

        records,
      },
      {
        headers: {
          "Cache-Control":
            "private, no-store, max-age=0, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error("DAILY CHECK-IN STATUS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load daily check-in",
      },
      { status: 500 }
    );
  }
}

// ============================================================
// POST: Claim daily check-in
// ============================================================

export async function POST(request: NextRequest) {
  try {
    // Validate request origin.
    const origin = request.headers.get("origin");

    if (!origin || origin !== request.nextUrl.origin) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid origin",
        },
        { status: 403 }
      );
    }

    // Authenticate wallet session.
    const wallet = await authenticate(request);

    if (!wallet) {
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
          message: "Wallet authentication required",
        },
        { status: 401 }
      );
    }

    // Claim through the database RPC.
    // The RPC handles duplicate protection and XP updates.
    const { data, error } = await supabaseAdmin.rpc(
      "claim_daily_checkin",
      {
        p_wallet_address: wallet,
      }
    );

    if (error) {
      console.error("DAILY CHECK-IN CLAIM ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to claim daily check-in",
        },
        { status: 500 }
      );
    }

    if (!data?.success) {
      const duplicate = Boolean(data?.duplicate);

      return NextResponse.json(
        {
          success: false,
          duplicate,
          message:
            data?.message ??
            "Check-in could not be claimed",
        },
        {
          status: duplicate ? 409 : 400,
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: data.message,
        reward: data,
      },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("DAILY CHECK-IN POST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to claim daily check-in",
      },
      { status: 500 }
    );
  }
}
