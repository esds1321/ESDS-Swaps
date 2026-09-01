import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"; // 1. Import SpeedInsights
import Web3Provider from "./providers/Web3Provider";

export const metadata: Metadata = {
  title: "ESDS SWAP",
  other: {
    "base:app_id": "6a856d926ea1f57fed3338b8",
  },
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
        antialiased
      `}
    >
      <body
        suppressHydrationWarning
        className="
          min-h-screen
          bg-slate-50
          text-slate-900
          dark:bg-[#050816]
          dark:text-white
          transition-colors
          duration-300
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
        
        {/* Vercel Metrics */}
        <Analytics />
        <SpeedInsights /> {/* 2. Tambahkan komponen di sini */}
      </body>
    </html>
  );
}