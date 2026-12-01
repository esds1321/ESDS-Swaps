"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";
import { ArrowLeftRight, ShieldCheck, Wallet } from "lucide-react";

import Navbar from "@/app/features/Component/layout/Navbar";
import PayCard from "@/app/features/Component/pay/components/PayCard";
import QRPanel from "@/app/features/Component/pay/components/QRPanel";

import type {
  QRCodeData,
  QRScanResult,
} from "@/app/features/Component/pay/types/qris";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export default function PayPage() {
  const [qr, setQr] = useState<QRCodeData | null>(null);

  function handleScan(result: QRScanResult) {
    console.log("QR Scan Result:", result);
  }

  return (
    <main
      className={`
        ${orbitron.className}
        relative min-h-screen w-full overflow-x-hidden
        bg-[#F5F7FB] text-slate-900
        transition-colors duration-300
        dark:bg-[#080B12] dark:text-white
      `}
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="
            absolute -right-40 -top-40
            h-[500px] w-[500px]
            rounded-full bg-blue-500/5
            blur-[140px]
            dark:bg-blue-500/[0.07]
          "
        />

        <div
          className="
            absolute -left-40 top-[500px]
            h-[400px] w-[400px]
            rounded-full bg-violet-500/5
            blur-[130px]
            dark:bg-violet-500/[0.04]
          "
        />
      </div>

      {/* Navbar */}
      <header className="relative z-20 w-full">
        <Navbar />
      </header>

      {/* Main */}
      <section
        className="
          relative z-10 mx-auto
          w-full max-w-[1500px]
          px-4 pb-12 pt-6
          sm:px-6 sm:pt-8
          lg:px-8 lg:pt-10
          xl:px-10
        "
      >
        {/* Page Header */}
        <div
          className="
            mb-7 flex flex-col
            gap-4
            sm:mb-9
            sm:flex-row sm:items-end
            sm:justify-between
          "
        >
          <div>
            <div
              className="
                mb-3 inline-flex
                items-center gap-2
                rounded-full
                border border-blue-500/20
                bg-blue-500/[0.06]
                px-3 py-1.5
                text-xs font-semibold
                tracking-wider
                text-blue-600
                dark:text-blue-400
              "
            >
              <Wallet className="h-3.5 w-3.5 shrink-0" />
              Web3 Payment
            </div>

            <h1
              className="
                text-2xl font-bold tracking-wide
                text-slate-900
                dark:text-white
                sm:text-3xl lg:text-4xl
              "
            >
              ESDS Pay
            </h1>

            <p
              className="
                mt-2 max-w-2xl
                text-xs font-medium leading-relaxed tracking-normal
                text-slate-500
                dark:text-zinc-400
                sm:text-sm sm:leading-7
              "
            >
              Scan QR codes or generate payment requests
              for fast and secure blockchain payments.
            </p>
          </div>

          {/* Security Badge */}
          <div
            className="
              flex w-fit items-center gap-2.5
              rounded-xl border border-emerald-500/15
              bg-emerald-500/[0.05]
              px-3.5 py-2.5
            "
          >
            <ShieldCheck
              className="
                h-4 w-4 shrink-0
                text-emerald-500
              "
            />

            <div>
              <p className="text-xs font-semibold tracking-wide text-emerald-600 dark:text-emerald-400">
                Secure Payment
              </p>

              <p className="mt-0.5 text-[10px] font-medium tracking-wider text-slate-500 dark:text-zinc-500">
                Powered by blockchain
              </p>
            </div>
          </div>
        </div>

        {/* Payment Layout */}
        <div
          className="
            grid w-full
            grid-cols-1
            items-start
            gap-5
            lg:grid-cols-[minmax(0,1fr)_400px]
            lg:gap-6
            xl:grid-cols-[minmax(0,1.15fr)_460px]
            xl:gap-8
            2xl:grid-cols-[minmax(0,1.2fr)_480px]
          "
        >
          {/* QR Scanner / Generator */}
          <div className="min-w-0">
            <div
              className="
                overflow-hidden
                rounded-2xl
                border border-slate-200/80
                bg-white
                shadow-[0_8px_40px_-15px_rgba(0,0,0,0.08)]
                dark:border-white/[0.07]
                dark:bg-[#0D111A]
                dark:shadow-[0_15px_60px_-20px_rgba(0,0,0,0.45)]
                sm:rounded-3xl
              "
            >
              {/* Panel Header */}
              <div
                className="
                  flex items-center
                  justify-between
                  border-b border-slate-100
                  px-4 py-4
                  dark:border-white/[0.06]
                  sm:px-5 sm:py-5
                "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-xl
                      bg-blue-500/10
                      text-blue-500
                    "
                  >
                    <ArrowLeftRight className="h-5 w-5" />
                  </div>

                  <div>
                    <h2
                      className="
                        text-xs font-bold tracking-wide
                        text-slate-900
                        dark:text-white
                        sm:text-sm
                      "
                    >
                      QR Payment
                    </h2>

                    <p
                      className="
                        mt-0.5 text-[11px] font-medium tracking-normal
                        text-slate-500
                        dark:text-zinc-500
                      "
                    >
                      Scan or create a payment QR
                    </p>
                  </div>
                </div>

                <span
                  className="
                    hidden items-center gap-1.5
                    rounded-full border
                    border-emerald-500/20
                    bg-emerald-500/[0.06]
                    px-2.5 py-1
                    text-[10px] font-semibold tracking-wider
                    text-emerald-600
                    dark:text-emerald-400
                    sm:inline-flex
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </div>

              {/* QRPanel */}
              <div
                className="
                  p-3
                  sm:p-5
                  lg:p-5
                  xl:p-6
                "
              >
                <QRPanel qr={qr} onScan={handleScan} />
              </div>
            </div>

            {/* Bottom Info */}
            <div
              className="
                mt-4 grid
                grid-cols-1 gap-3
                sm:grid-cols-2
              "
            >
              <div
                className="
                  flex items-start gap-3
                  rounded-xl border
                  border-slate-200/70
                  bg-white/70
                  p-3.5
                  dark:border-white/[0.06]
                  dark:bg-white/[0.02]
                "
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />

                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-800 dark:text-zinc-200">
                    Secure Transactions
                  </p>

                  <p className="mt-1 text-[11px] font-medium leading-relaxed tracking-normal text-slate-500 dark:text-zinc-500">
                    Payments are processed securely through supported blockchain networks.
                  </p>
                </div>
              </div>

              <div
                className="
                  flex items-start gap-3
                  rounded-xl border
                  border-slate-200/70
                  bg-white/70
                  p-3.5
                  dark:border-white/[0.06]
                  dark:bg-white/[0.02]
                "
              >
                <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />

                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-800 dark:text-zinc-200">
                    Multi-Network
                  </p>

                  <p className="mt-1 text-[11px] font-medium leading-relaxed tracking-normal text-slate-500 dark:text-zinc-500">
                    Choose your preferred network and supported payment currency.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="min-w-0 lg:sticky lg:top-24">
            <PayCard onGenerateQr={setQr} />
          </div>
        </div>

        {/* Footer */}
        <footer
          className="
            mt-10 border-t
            border-slate-200/70
            pt-5
            dark:border-white/[0.06]
          "
        >
          <div
            className="
              flex flex-col gap-2
              text-center
              sm:flex-row sm:items-center
              sm:justify-between sm:text-left
            "
          >
            <p className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-zinc-500">
              ESDS Pay · Decentralized Payment Infrastructure
            </p>

            <p className="text-[11px] font-medium tracking-wide text-slate-400 dark:text-zinc-600">
              Payments powered by blockchain technology
            </p>
          </div>
        </footer>
      </section>
    </main>
  );
}