import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    accountAssociation: {
      header:
        "eyJmaWQiOjM5NTI5NSwidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweGYxMzA2MGJkNUE2Q2Q5NzEwY0RFNzk2N0EwNDY3REUxYTk5MTQ0MkMifQ",
      payload:
        "eyJkb21haW4iOiJlc2RzLXN3YXBzLnZlcmNlbC5hcHAifQ",
      signature:
        "qNZMze8y9Z9C0RU9pmRXEBrtiOBSriB2MMCX6XEz9uoQ07g6vGuMQUMxgzuTijqGR63uebKJepvYa5x1JN/98Bw=",
    },

    miniapp: {
      version: "1",
      name: "ESDS Swap",
      subtitle: "Cross-chain swaps made simple",
      description:
        "ESDS Swap is a cross-chain DEX aggregator powered by Delora Protocol.",

      iconUrl: "https://esds-swaps.vercel.app/logo/esds123.svg",
      homeUrl: "https://esds-swaps.vercel.app/logo/swap",
      imageUrl: "https://esds-swaps.vercel.app/logo/esdsNews.svg",
      splashImageUrl: "https://esds-swaps.vercel.app/logo/esdsNews.svg",

      splashBackgroundColor: "#000000",

      primaryCategory: "finance",

      tags: [
        "swap",
        "defi",
        "cross-chain",
        "base",
        "dex",
      ],
    },
  });
}