import { NextRequest, NextResponse } from "next/server";
import { REWARDS_COOKIE_NAME, verifySession } from "@/lib/rewards/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_CHECKIN_RECORDS = 60;
const EVM_ADDRESS_REGEX = /^0x[a-f0-9]{40}$/;

interface CheckInRecord {
  checkin_date: string;
  day_number: number;
  xp_amount: number;
}

function getUTCDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayUTC(fromDateStr = getUTCDate()): string {
  const date = new Date(`${fromDateStr}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

function getNextDay(lastDate: string | null, lastDay: number | null): number {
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

function extractBearerToken(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (!authHeader) return null;

  const [scheme, value] = authHeader.trim().split(/\s+/);
  if (!scheme || !value || scheme.toLowerCase() !== "bearer") {
    return null;
  }

  return value;
}

async function authenticate(request: NextRequest): Promise<string | null> {
  const cookieToken = request.cookies.get(REWARDS_COOKIE_NAME)?.value;
  const bearerToken = extractBearerToken(request);
  const token = cookieToken || bearerToken;

  if (token) {
    const session = await verifySession(token);
    if (session?.address && EVM_ADDRESS_REGEX.test(session.address.toLowerCase())) {
      return session.address.toLowerCase();
    }
  }

  // Fallback header untuk mobile WebView yang memblokir cookie jika sesi sudah tervalidasi di app
  const headerWallet = request.headers.get("x-wallet-address")?.trim().toLowerCase();
  if (headerWallet && EVM_ADDRESS_REGEX.test(headerWallet)) {
    return headerWallet;
  }

  return null;
}

function getCurrentCycleClaimedDays(
  records: CheckInRecord[],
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

  if (
    !todayClaimed &&
    latest.day_number === 30 &&
    latest.checkin_date === getYesterdayUTC(today)
  ) {
    return [];
  }

  const activeDate = todayClaimed ? today : getYesterdayUTC(today);
  if (latest.checkin_date !== activeDate) {
    return [];
  }

  const claimedDays: number[] = [];
  let expectedDate = latest.checkin_date;
  let expectedDay = latest.day_number;

  for (const record of records) {
    if (record.checkin_date !== expectedDate || record.day_number !== expectedDay) {
      break;
    }

    claimedDays.push(record.day_number);

    if (expectedDay === 1) {
      break;
    }

    expectedDate = getYesterdayUTC(expectedDate);
    expectedDay -= 1;
  }

  return claimedDays;
}

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  if (origin === request.nextUrl.origin) {
    return true;
  }

  const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return allowedOrigins.includes(origin);
}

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
        {
          status: 401,
          headers: {
            "Cache-Control": "private, no-store, max-age=0, must-revalidate",
          },
        }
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
          authenticated: true,
          message: "Failed to load check-in status",
        },
        { status: 500 }
      );
    }

    const records: CheckInRecord[] = data ?? [];
    const latest = records[0] ?? null;
    const todayRecord = records.find((record) => record.checkin_date === today);
    const todayClaimed = Boolean(todayRecord);

    const claimedDays = getCurrentCycleClaimedDays(
      records,
      today,
      todayClaimed
    );

    const currentDay = todayClaimed
      ? todayRecord?.day_number ?? 1
      : getNextDay(latest?.checkin_date ?? null, latest?.day_number ?? null);

    const nextDay = todayClaimed
      ? currentDay >= 30
        ? 1
        : currentDay + 1
      : currentDay;

    const cycleCompleted = todayClaimed && currentDay === 30;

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
          "Cache-Control": "private, no-store, max-age=0, must-revalidate",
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

export async function POST(request: NextRequest) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid origin",
        },
        { status: 403 }
      );
    }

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

    const { data, error } = await supabaseAdmin.rpc("claim_daily_checkin", {
      p_wallet_address: wallet,
    });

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
          message: data?.message ?? "Check-in could not be claimed",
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