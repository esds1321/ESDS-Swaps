"use client";

import {
  QrCode,
  ScanLine,
} from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/features/Component/Swaps/ui/tabs";

import {
  Card,
} from "@/app/features/Component/Swaps/ui/card";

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

export default function QRPanel({
  qr,
  onScan,
}: QRPanelProps) {
  return (
    <Tabs
      defaultValue="scan"
      className="flex h-full w-full flex-col gap-4"
    >
      {/* 
        PERBAIKAN TABS: 
        - Menggunakan ! (important) misal `!bg-slate-100` agar class tidak kalah dengan default ui/tabs.tsx
        - Background dibuat sedikit lebih terang (`#111620`) dari background halaman utama.
      */}
      <TabsList 
        className="
          grid 
          w-full 
          grid-cols-2 
          h-14
          items-center 
          rounded-2xl 
          !bg-slate-100 
          dark:!bg-[#111620] 
          p-1.5 
          border 
          border-slate-200 
          dark:border-slate-800/80
        "
      >
        <TabsTrigger
          value="scan"
          className="
            flex
            h-full
            items-center
            justify-center
            gap-2 
            rounded-xl 
            text-[15px] 
            font-medium 
            transition-all 
            duration-300 
            text-slate-500 
            dark:text-slate-400
            hover:text-slate-700
            dark:hover:text-slate-200
            data-[state=active]:!bg-white 
            dark:data-[state=active]:!bg-[#1e293b] 
            data-[state=active]:!text-blue-600 
            dark:data-[state=active]:!text-white 
            data-[state=active]:shadow-md
            border border-transparent
            dark:data-[state=active]:!border-slate-700/50
          "
        >
          <ScanLine className="h-4 w-4" />
          Scan QR
        </TabsTrigger>

        <TabsTrigger
          value="generate"
          className="
            flex
            h-full
            items-center
            justify-center
            gap-2 
            rounded-xl 
            text-[15px] 
            font-medium 
            transition-all 
            duration-300 
            text-slate-500 
            dark:text-slate-400
            hover:text-slate-700
            dark:hover:text-slate-200
            data-[state=active]:!bg-white 
            dark:data-[state=active]:!bg-[#1e293b] 
            data-[state=active]:!text-blue-600 
            dark:data-[state=active]:!text-white 
            data-[state=active]:shadow-md
            border border-transparent
            dark:data-[state=active]:!border-slate-700/50
          "
        >
          <QrCode className="h-4 w-4" />
          Generate QR
        </TabsTrigger>
      </TabsList>

      {/* Konten Card Tetap di Bawah */}
      <Card 
        className="
          flex-1 
          w-full 
          overflow-hidden 
          rounded-3xl 
          border 
          border-slate-200 
          dark:border-slate-800/60 
          bg-white 
          dark:bg-[#131823]/60 
          shadow-xl 
          backdrop-blur-md
        "
      >
        <TabsContent
          value="scan"
          className="h-full p-4 md:p-6 mt-0 outline-none border-none"
        >
          <QRScanner
            onScan={onScan}
          />
        </TabsContent>

        <TabsContent
          value="generate"
          className="h-full p-4 md:p-6 mt-0 outline-none border-none"
        >
          {qr ? (
            <QRCode qr={qr} />
          ) : (
            <div 
              className="
                flex 
                h-full 
                min-h-[300px] 
                md:min-h-[400px] 
                flex-col 
                items-center 
                justify-center 
                rounded-2xl 
                border 
                border-dashed 
                border-slate-300 
                dark:border-slate-700/60 
                py-10 
                px-4
              "
            >
              <QrCode className="mb-4 md:mb-5 h-16 w-16 md:h-20 md:w-20 text-slate-400 dark:text-slate-600" />

              <h3 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-slate-200">
               QR Not Created Yet
              </h3>

              <p className="mt-2 md:mt-3 max-w-sm text-center text-sm text-slate-500 dark:text-slate-400">
                Enter the payment amount then click the button
                <span className="font-semibold text-slate-700 dark:text-slate-300"> Generate QR</span>.
              </p>
            </div>
          )}
        </TabsContent>
      </Card>
    </Tabs>
  );
}