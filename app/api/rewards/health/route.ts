import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { data, error, count, status, statusText } =
      await supabaseAdmin
        .from("user_rewards")
        .select("id", { count: "exact", head: true });

    if (error) {
      console.error("SUPABASE ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Supabase query failed",
          error: {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
            status,
            statusText,
          },
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "ESDS Rewards connected to Supabase",
      database: "connected",
      table: "user_rewards",
      totalUsers: count ?? 0,
    });
  } catch (error) {
    console.error("REWARDS HEALTH ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}