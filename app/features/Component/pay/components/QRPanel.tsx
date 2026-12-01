
"use client";

import {
  QrCode,
  ScanLine,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/features/Component/Swaps/ui/tabs";

import { Card } from "@/app/features/Component/Swaps/ui/card";

import type {
  QRCodeData,
  QRScanResult,
} from "../types/qris";

import QRCode from "./QRCode";
import QRScanner from "./QRScanner";

interface QRPanelProps {
  qr: QRCodeData | null;
  onScan: (result: QRScanResult) => void;
}

export default function QRPanel({ qr, onScan }: QRPanelProps) {
  return (
    <Tabs
      defaultValue="scan"
      className="flex w-full flex-col gap-4"
    >
      {/* TAB SELECTOR */}
      <TabsList
        className="
          grid h-12 w-full
          grid-cols-2
          gap-1
          rounded-xl
          border-0
          bg-transparent
          p-0
          shadow-none
        "
      >
        {/* SCAN TAB */}
        <TabsTrigger
          value="scan"
          className="
            group
            flex h-full
            items-center justify-center
            gap-2
            rounded-xl
            border border-transparent
            bg-transparent
            px-3
            text-sm font-semibold
            text-slate-500
            transition-all duration-200
            hover:text-slate-900
            dark:text-zinc-400
            dark:hover:text-white

            data-[state=active]:border-slate-200
            data-[state=active]:bg-white
            data-[state=active]:text-blue-600
            data-[state=active]:shadow-sm

            dark:data-[state=active]:border-white/[0.08]
            dark:data-[state=active]:bg-[#151B27]
            dark:data-[state=active]:text-blue-400
            dark:data-[state=active]:shadow-none
          "
        >
          <span
            className="
              flex h-8 w-8
              items-center justify-center
              rounded-lg
              bg-slate-100
              transition-colors
              group-data-[state=active]:bg-blue-500/10
              dark:bg-white/[0.04]
              dark:group-data-[state=active]:bg-blue-500/10
            "
          >
            <ScanLine className="h-4 w-4" />
          </span>

          Scan QR
        </TabsTrigger>

        {/* GENERATE TAB */}
        <TabsTrigger
          value="generate"
          className="
            group
            flex h-full
            items-center justify-center
            gap-2
            rounded-xl
            border border-transparent
            bg-transparent
            px-3
            text-sm font-semibold
            text-slate-500
            transition-all duration-200
            hover:text-slate-900
            dark:text-zinc-400
            dark:hover:text-white

            data-[state=active]:border-slate-200
            data-[state=active]:bg-white
            data-[state=active]:text-blue-600
            data-[state=active]:shadow-sm

            dark:data-[state=active]:border-white/[0.08]
            dark:data-[state=active]:bg-[#151B27]
            dark:data-[state=active]:text-blue-400
            dark:data-[state=active]:shadow-none
          "
        >
          <span
            className="
              flex h-8 w-8
              items-center justify-center
              rounded-lg
              bg-slate-100
              transition-colors
              group-data-[state=active]:bg-blue-500/10
              dark:bg-white/[0.04]
              dark:group-data-[state=active]:bg-blue-500/10
            "
          >
            <QrCode className="h-4 w-4" />
          </span>

          <span>Generate QR</span>

          {qr && (
            <span
              className="
                h-2 w-2
                rounded-full
                bg-emerald-500
                shadow-[0_0_8px_rgba(16,185,129,0.5)]
              "
            />
          )}
        </TabsTrigger>
      </TabsList>

      {/* MAIN CONTENT */}
      <Card
        className="
          relative w-full
          overflow-hidden
          rounded-2xl
          border border-slate-200/80
          bg-white
          shadow-sm
          dark:border-white/[0.07]
          dark:bg-[#0D111A]
          dark:shadow-none
          sm:rounded-3xl
        "
      >
        {/* Subtle top glow */}
        <div
          className="
            pointer-events-none
            absolute inset-x-0 top-0
            h-32
            bg-gradient-to-b
            from-blue-500/[0.035]
            to-transparent
            dark:from-blue-500/[0.045]
          "
        />

        {/* ================= SCAN QR ================= */}
        <TabsContent
          value="scan"
          className="
            relative mt-0
            space-y-5
            border-none
            p-4 outline-none
            sm:p-5
            lg:p-6
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3
                className="
                  text-base font-semibold
                  tracking-tight
                  text-slate-900
                  dark:text-zinc-100
                "
              >
                Scan Payment QR
              </h3>

              <p
                className="
                  mt-1 text-xs
                  text-slate-500
                  dark:text-zinc-500
                "
              >
                Scan a QR code to initiate payment
              </p>
            </div>

            <div
              className="
                inline-flex shrink-0
                items-center gap-1.5
                rounded-full
                border border-emerald-500/15
                bg-emerald-500/[0.06]
                px-2.5 py-1
                text-[10px] font-medium
                text-emerald-600
                dark:text-emerald-400
              "
            >
              <ShieldCheck className="h-3 w-3" />
              Secure
            </div>
          </div>

          {/* Scanner */}
          <div
            className="
              overflow-hidden
              rounded-2xl
              border border-slate-200
              bg-slate-50
              dark:border-white/[0.06]
              dark:bg-[#080B11]
            "
          >
            <QRScanner onScan={onScan} />
          </div>

          {/* Instruction */}
          <div
            className="
              flex items-start gap-3
              rounded-xl
              border border-blue-500/10
              bg-blue-500/[0.035]
              p-3.5
              dark:bg-blue-500/[0.04]
            "
          >
            <div
              className="
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-lg
                bg-blue-500/10
                text-blue-500
              "
            >
              <ScanLine className="h-4 w-4" />
            </div>

            <div>
              <p
                className="
                  text-xs font-semibold
                  text-slate-800
                  dark:text-zinc-200
                "
              >
                How to scan
              </p>

              <p
                className="
                  mt-1 text-xs
                  leading-relaxed
                  text-slate-500
                  dark:text-zinc-500
                "
              >
                Position the QR code inside the camera frame.
                Make sure the code is clear, well-lit, and
                completely visible.
              </p>
            </div>
          </div>
        </TabsContent>

        {/* ================= GENERATE QR ================= */}
        <TabsContent
          value="generate"
          className="
            relative mt-0
            space-y-5
            border-none
            p-4 outline-none
            sm:p-5
            lg:p-6
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3
                className="
                  text-base font-semibold
                  tracking-tight
                  text-slate-900
                  dark:text-zinc-100
                "
              >
                Payment QR
              </h3>

              <p
                className="
                  mt-1 text-xs
                  text-slate-500
                  dark:text-zinc-500
                "
              >
                Your payment request
              </p>
            </div>

            {qr && (
              <span
                className="
                  inline-flex items-center
                  gap-1.5 rounded-full
                  border border-emerald-500/20
                  bg-emerald-500/[0.06]
                  px-2.5 py-1
                  text-[10px] font-medium
                  text-emerald-600
                  dark:text-emerald-400
                "
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Generated
              </span>
            )}
          </div>

          {/* QR RESULT */}
          {qr ? (
            <div
              className="
                overflow-hidden
                rounded-2xl
                border border-slate-200
                bg-slate-50
                dark:border-white/[0.06]
                dark:bg-[#080B11]
              "
            >
              <QRCode qr={qr} />
            </div>
          ) : (
            /* EMPTY STATE */
            <div
              className="
                relative flex
                min-h-[320px]
                flex-col items-center
                justify-center
                overflow-hidden
                rounded-2xl
                border border-dashed
                border-slate-300
                bg-slate-50/80
                px-5 py-10
                text-center
                dark:border-white/[0.10]
                dark:bg-[#080B11]
                sm:min-h-[380px]
                sm:px-8
              "
            >
              {/* Glow */}
              <div
                className="
                  pointer-events-none
                  absolute left-1/2 top-1/2
                  h-56 w-56
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-blue-500/[0.06]
                  blur-[80px]
                "
              />

              {/* Icon */}
              <div
                className="
                  relative mb-5
                  flex h-20 w-20
                  items-center justify-center
                  rounded-2xl
                  border border-blue-500/15
                  bg-white
                  shadow-sm
                  dark:border-blue-500/15
                  dark:bg-[#121A28]
                  dark:shadow-none
                "
              >
                <QrCode
                  className="
                    h-9 w-9
                    text-blue-500
                    sm:h-10 sm:w-10
                  "
                />

                <div
                  className="
                    absolute -right-2 -top-2
                    flex h-7 w-7
                    items-center justify-center
                    rounded-full
                    border-2 border-slate-50
                    bg-blue-500
                    text-white
                    dark:border-[#080B11]
                  "
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Text */}
              <h3
                className="
                  relative text-base
                  font-bold tracking-tight
                  text-slate-900
                  dark:text-white
                  sm:text-lg
                "
              >
                No Payment QR Yet
              </h3>

              <p
                className="
                  relative mt-2
                  max-w-sm
                  text-xs leading-6
                  text-slate-500
                  dark:text-zinc-500
                  sm:text-sm
                "
              >
                Enter your payment amount and select
                your currency and network. Your QR
                payment request will appear here.
              </p>

              {/* Steps */}
              <div
                className="
                  relative mt-6
                  flex flex-col
                  gap-2.5
                  text-left
                "
              >
                {[
                  "Enter payment amount",
                  "Select currency and network",
                  "Generate your payment QR",
                ].map((step, index) => (
                  <div
                    key={step}
                    className="
                      flex items-center
                      gap-2.5
                      text-xs
                      text-slate-500
                      dark:text-zinc-400
                    "
                  >
                    <span
                      className="
                        flex h-5 w-5
                        shrink-0 items-center
                        justify-center
                        rounded-full
                        border border-slate-200
                        bg-white
                        text-[10px] font-semibold
                        text-slate-500
                        dark:border-white/[0.08]
                        dark:bg-white/[0.04]
                      "
                    >
                      {index + 1}
                    </span>

                    {step}
                  </div>
                ))}
              </div>

              {/* Action hint */}
              <div
                className="
                  relative mt-7
                  inline-flex items-center
                  gap-2 rounded-full
                  bg-blue-500/[0.07]
                  px-3 py-2
                  text-xs font-medium
                  text-blue-600
                  dark:text-blue-400
                "
              >
                <span>Use the payment form</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          )}
        </TabsContent>
      </Card>
    </Tabs>
  );
}
