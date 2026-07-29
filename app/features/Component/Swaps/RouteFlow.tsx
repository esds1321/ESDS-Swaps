"use client";

import {
  ArrowRight,
  Wallet,
  ArrowDownToLine,
  Zap,
  Waypoints,
  Layers,
  Orbit
} from "lucide-react";

interface RouteFlowProps {
  from: string;
  route?: string[] | any[];
  to: string;
}

export default function RouteFlow({ from, route = [], to }: RouteFlowProps) {
  
  // 1. FUNGSI PENCEGAT: Mengubah nama kasar dari API menjadi nama UI yang elegan
  const formatStepName = (name: string) => {
    if (!name || name === "-") return ""; // Abaikan jika kosong atau berupa strip "-"
    
    const lower = name.toLowerCase();

    // Jika API mengirim "NEAR INTENTS" atau variannya, paksa ubah menjadi "Relay"
    if (lower.includes("near intent") || lower.includes("intent")) {
      return "Relay";
    }

    // (Opsional) Tambahkan aturan lain di sini jika ada nama API yang jelek
    // if (lower.includes("stargate")) return "Stargate Bridge";

    return name;
  };

  // 2. Gabungkan rute dan terapkan format penamaan
  const routeArray = Array.isArray(route) ? route : (route ? [route] : []);
  
  const rawSteps = [from, ...routeArray, to].map(formatStepName);

  // 3. Bersihkan data
  const steps = rawSteps
    .filter(Boolean) // Hapus elemen yang string kosong
    // KUNCI PERBAIKAN: Hapus duplikat berurutan (Misal: Relay -> Relay menjadi Relay)
    .filter((step, index, arr) => index === 0 || step !== arr[index - 1]);

  // 4. Deteksi ikon dinamis berdasarkan nama yang sudah dirapikan
  const getStepIcon = (name: string) => {
    const lowerName = name.toLowerCase();
    
    if (lowerName.includes("source") || lowerName.includes("wallet")) 
      return Wallet;
    if (lowerName.includes("destination") || lowerName.includes("target")) 
      return ArrowDownToLine;
    if (lowerName.includes("relay") || lowerName.includes("solver") || lowerName.includes("zap")) 
      return Zap; // Ikon petir untuk Relay
    if (lowerName.includes("swap") || lowerName.includes("dex") || lowerName.includes("amm")) 
      return Layers;
    if (lowerName.includes("bridge") || lowerName.includes("network")) 
      return Waypoints;
      
    return Orbit; // Default ikon
  };

  return (
    <div className="flex items-center gap-1.5">
      {steps.map((stepName, index) => {
        const isLast = index === steps.length - 1;
        const Icon = getStepIcon(stepName);

        return (
          <div key={`${stepName}-${index}`} className="flex items-center gap-1.5">
            
            {/* BADGE RUTE BER-IKON */}
            <div
              className="
                flex
                items-center
                gap-1.5
                rounded-full
                border
                border-blue-200 dark:border-blue-500/20
                bg-blue-50 dark:bg-blue-500/10
                px-2.5
                py-1
                transition-all
                hover:border-blue-300 dark:hover:border-blue-500/40
                hover:bg-blue-100 dark:hover:bg-blue-500/20
              "
            >
              <Icon size={12} className="text-blue-600 dark:text-blue-400 shrink-0 transition-colors" />
              <span className="text-[10px] md:text-[11px] font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap transition-colors">
                {stepName}
              </span>
            </div>

            {/* PANAH (ARROW) */}
            {!isLast && (
              <ArrowRight size={12} className="text-slate-400 dark:text-slate-500 shrink-0 transition-colors" />
            )}
            
          </div>
        );
      })}
    </div>
  );
}