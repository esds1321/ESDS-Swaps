"use client";

import {
  useEffect,
  useState,
} from "react";
import { Orbitron } from "next/font/google";

import {
  useSwapStore,
} from "@/app/store/swap-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

const QUOTE_TIMEOUT = 15;

export default function QuoteTimer() {
  const {
    quoteUpdatedAt,
    quoteExpiresAt,
    setQuoteExpiresAt,
    isQuoteExpired,
  } = useSwapStore();

  const [seconds, setSeconds] = useState(
    QUOTE_TIMEOUT
  );

  useEffect(() => {
    if (!quoteUpdatedAt) {
      setSeconds(QUOTE_TIMEOUT);
      return;
    }

    // setiap quote baru datang,
    // set waktu kadaluarsa = sekarang + 15 detik
    const expiresAt =
      quoteUpdatedAt +
      QUOTE_TIMEOUT * 1000;

    if (
      quoteExpiresAt !== expiresAt
    ) {
      setQuoteExpiresAt(
        expiresAt
      );
    }

    function updateTimer() {
      const remaining = Math.max(
        Math.ceil(
          (expiresAt - Date.now()) /
            1000
        ),
        0
      );

      setSeconds(remaining);
    }

    updateTimer();

    const timer = setInterval(
      updateTimer,
      1000
    );

    return () => {
      clearInterval(timer);
    };
  }, [
    quoteUpdatedAt,
    quoteExpiresAt,
    setQuoteExpiresAt,
  ]);

  if (!quoteUpdatedAt) {
    return null;
  }

  return (
    <div
      className={`
        ${orbitron.className}
        mt-2
        flex
        justify-end
        text-xs
      `}
    >
      {isQuoteExpired() ? (
        <span
          className="
            text-red-400
          "
        >
          Quote expired
        </span>
      ) : (
        <span
          className="
            text-slate-400
          "
        >
          Refreshing quote in{" "}
          {seconds}s
        </span>
      )}
    </div>
  );
}