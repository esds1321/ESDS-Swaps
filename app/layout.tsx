import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import Web3Provider from "./providers/Web3Provider";

export const metadata: Metadata = {
  title: "ESDS SWAPS",
  description: "Decentralized Swaps All in one place",

  icons: {
    icon: [
      {
        url: "/logo/EsdsFavicon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        url: "/logo/EsdsFavicon.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
    shortcut: [
      {
        url: "/logo/EsdsFavicon.png",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/logo/EsdsFavicon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  other: {
    "base:app_id": "6a856d926ea1f57fed3338b8",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
  ],
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        h-full
        overflow-x-hidden
        antialiased
      `}
    >
      <body
        suppressHydrationWarning
        className="
          min-h-[100dvh]
          overflow-x-hidden
          bg-slate-50
          text-slate-900
          transition-colors
          duration-300
          dark:bg-[#050816]
          dark:text-white
        "
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <Web3Provider>
            {children}

            <Toaster
              position="top-right"
              richColors
              closeButton
              duration={4000}
              expand
              theme="system"
            />
          </Web3Provider>
        </ThemeProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}