"use client";

import { Orbitron } from "next/font/google";
import { useSwapStore } from "@/app/store/swap-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function PriceImpactWarning() {
  const { quote } = useSwapStore();

  // 1. Mencegah aplikasi crash jika 'quote' belum tersedia
  if (!quote || !quote.priceImpact) {
    return null;
  }

  // 2. Bersihkan karakter '%' jika ada sebelum mengubahnya menjadi Number
  const rawImpact = String(quote.priceImpact).replace("%", "");
  const impact = Number(rawImpact);

  // Jika hasilnya bukan angka yang valid, atau impact di bawah 3%, jangan tampilkan apa-apa
  if (Number.isNaN(impact) || impact < 3) {
    return null;
  }

  const danger = impact >= 10;
  const blocked = impact >= 15;

  return (
    <div
      className={`
        ${orbitron.className}
        mt-4
        rounded-xl
        border
        p-3
        text-sm
        ${
          blocked
            ? "border-red-600 bg-red-600/10 text-red-300"
            : danger
            ? "border-red-500 bg-red-500/10 text-red-300"
            : "border-yellow-500 bg-yellow-500/10 text-yellow-300"
        }
      `}
    >
      <p className="font-semibold">
        {blocked
          ? "Swap Blocked"
          : danger
          ? "High Price Impact"
          : "Price Impact Warning"}
      </p>

      <p className="mt-1">
        Estimated price impact:{" "}
        <strong>{impact.toFixed(2)}%</strong>
      </p>

      {blocked && (
        <p className="mt-2 text-xs opacity-90">
          Price impact terlalu tinggi. Coba kurangi jumlah swap atau gunakan rute lain.
        </p>
      )}
    </div>
  );
}