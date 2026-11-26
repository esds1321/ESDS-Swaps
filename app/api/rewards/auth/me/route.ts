import { NextRequest, NextResponse } from "next/server";

import {
  REWARDS_COOKIE_NAME,
  verifySession,
} from "@/lib/rewards/auth";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(REWARDS_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({
      success: true,
      authenticated: false,
    });
  }

  const session = verifySession(token);

  if (!session) {
    const response = NextResponse.json({
      success: true,
      authenticated: false,
    });

    response.cookies.delete(REWARDS_COOKIE_NAME);

    return response;
  }

  return NextResponse.json({
    success: true,
    authenticated: true,
    address: session.address,
    chainId: session.chainId,
    expiresAt: session.expiresAt,
  });
}