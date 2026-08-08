import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    miniapp: {
      version: "1",
      name: "ESDS Swap",
      subtitle: "Cross-chain swaps made simple",
      description:
        "ESDS Swap is a cross-chain DEX aggregator powered by Delora Protocol.",
      iconUrl: "https://esds-swaps.vercel.app/icon.png",
      homeUrl: "https://esds-swaps.vercel.app/swap",
      imageUrl: "https://esds-swaps.vercel.app/image.png",
      splashImageUrl: "https://esds-swaps.vercel.app/splash.png",
      splashBackgroundColor: "#000000",
      primaryCategory: "finance",
      tags: ["swap", "defi", "cross-chain", "base", "dex"],
    },
  });
}