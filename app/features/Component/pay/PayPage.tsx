"use client";

import { useState } from "react";

import Navbar from "@/app/features/Component/layout/Navbar";
import PayCard from "@/app/features/Component/pay/components/PayCard";
import QRPanel from "@/app/features/Component/pay/components/QRPanel";

import type {
  QRCodeData,
  QRScanResult,
} from "@/app/features/Component/pay/types/qris";

export default function PayPage() {
  const [qr, setQr] = useState<QRCodeData | null>(null);

  function handleScan(result: QRScanResult) {
    console.log("QR Scan Result:", result);
  }

  return (
    <main
      className="
        min-h-screen
        w-full
        overflow-x-hidden
        bg-slate-50
        text-slate-900
        transition-colors
        dark:bg-[#0B0E14]
        dark:text-white
        pb-12
      "
    >
      {/* ---------------------------------------------------------------- */}
      {/* Navbar (Full Width) */}
      {/* ---------------------------------------------------------------- */}
      <header className="w-full shrink-0">
        <Navbar />
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Main Content (Max Width Container) */}
      {/* ---------------------------------------------------------------- */}
      <section className="w-full px-4 pt-6 md:px-8 md:pt-8">
        <div className="mx-auto w-full max-w-7xl">
          
          {/* Header / Title */}
          <div className="mb-6 flex flex-col gap-2 md:mb-8">
          </div>

          {/* 
            Grid Layout Responsif 
            - grid-cols-1 : Default (Mobile) jadi 1 kolom bertumpuk ke bawah
            - lg:grid-cols-[1fr_420px] : Di tablet/laptop kecil mulai dibagi 2
            - xl:grid-cols-[1.6fr_520px] : Di layar besar (Desktop) sesuai ukuran awal Anda
          */}
          <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_420px] xl:grid-cols-[1.6fr_520px] xl:gap-8">
            
            {/* 
              QR Panel
              Karena ditulis pertama di dalam kode:
              - Di HP: Muncul di ATAS
              - Di Desktop: Muncul di KIRI
              (Class order-1 dan order-2 sudah dihapus agar mengikuti urutan natural HTML)
            */}
            <div className="w-full min-w-0">
              <QRPanel qr={qr} onScan={handleScan} />
            </div>
            
            {/* 
              Pay Card (Formulir Pembayaran)
              Karena ditulis kedua di dalam kode:
              - Di HP: Muncul di BAWAH QR Panel
              - Di Desktop: Muncul di KANAN
            */}
            <div className="w-full min-w-0">
              <PayCard onGenerateQr={setQr} />
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}