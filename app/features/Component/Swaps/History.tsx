"use client";

import { Orbitron } from "next/font/google";
import { useHistoryStore } from "@/app/store/history-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

function shortHash(hash?: string) {
  if (!hash) return "-";
  return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
}

function formatDate(timestamp?: number) {
  if (!timestamp) return "-";
  return new Date(timestamp).toLocaleString();
}

export default function History() {
  const { history, clearHistory } = useHistoryStore();

  return (
    <div className={`${orbitron.className} p-4 md:p-5 text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
      {/* Header Action */}
      <div className="mb-4 flex items-center justify-end">
        {history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="
              rounded-xl
              border border-red-200 dark:border-red-500/20
              bg-red-50 dark:bg-red-500/10
              px-3
              py-1.5
              text-xs
              font-medium
              text-red-600 dark:text-red-400
              transition-colors
              hover:bg-red-100 dark:hover:bg-red-500/20
            "
          >
            Clear History
          </button>
        )}
      </div>

      {/* Empty State */}
      {history.length === 0 ? (
        <div
          className="
            flex
            h-40
            items-center
            justify-center
            rounded-2xl
            border
            border-dashed
            border-slate-300 dark:border-slate-700/80
            bg-slate-50 dark:bg-[#131823]/50
            transition-colors
          "
        >
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No swaps yet
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.hash}
              className="
                rounded-2xl
                border
                border-slate-200 dark:border-slate-800/60
                bg-white dark:bg-[#131823]/60
                p-4
                transition-all duration-300
                hover:border-blue-500/30
              "
            >
              {/* Top */}
              <div className="flex items-center justify-between">
                <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                  {item.fromAmount} {item.fromToken}

                  <span className="mx-2 text-slate-400 dark:text-slate-500">
                    →
                  </span>

                  {item.toToken}
                </div>

                <span
                  className="
                    rounded-full
                    bg-green-100 dark:bg-green-500/10
                    px-2.5
                    py-0.5
                    text-[11px]
                    font-medium
                    text-green-700 dark:text-green-400
                  "
                >
                  Success
                </span>
              </div>

              {/* Info */}
              <div className="mt-3.5 space-y-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Network</span>
                  <span className="text-slate-900 dark:text-slate-200 font-medium">
                    {item.chain || "-"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Date</span>
                  <span className="text-slate-900 dark:text-slate-200 font-medium">
                    {formatDate(item.date)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Hash</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">
                    {shortHash(item.hash)}
                  </span>
                </div>
              </div>

              {/* Explorer */}
              {item.explorer && (
                <a
                  href={item.explorer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-4
                    inline-flex
                    items-center
                    rounded-xl
                    bg-blue-50 dark:bg-blue-500/10
                    px-3.5
                    py-1.5
                    text-xs
                    font-medium
                    text-blue-600 dark:text-blue-400
                    transition-colors
                    hover:bg-blue-100 dark:hover:bg-blue-500/20
                  "
                >
                  View Transaction ↗
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}