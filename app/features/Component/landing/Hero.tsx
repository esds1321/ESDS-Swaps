"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Orbitron } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/app/features/Component/Swaps/ui/button";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

const TOP_HEADLINE = "Beyond Swaps One Ecosystem & Endless Possibilities";
const BOTTOM_HEADLINE = "Made Simple";
const FULL_HEADLINE = `${TOP_HEADLINE}\n${BOTTOM_HEADLINE}`;
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

const STATS = [
  { label: "Chat your needs", value: "AI Agent" },
  { label: "Trade Yes/No", value: "Prediction" },
  { label: "Asset Markets", value: "Stocks & Crypto" },
  { label: "Buy with Crypto", value: "ESDS Pay" },
];

interface ScrambleLabelProps {
  text: string;
  triggerKey?: number;
  className?: string;
}

function ScrambleLabel({
  text,
  triggerKey = 0,
  className = "",
}: ScrambleLabelProps) {
  const [displayText, setDisplayText] = useState(text);
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const isFirstRenderRef = useRef(true);

  const stopAnimation = () => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    startTimeRef.current = null;
  };

  const triggerScramble = () => {
    stopAnimation();
    const duration = 420;

    const step = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const settledCount = Math.floor(progress * text.length);

      const nextText = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < settledCount) return char;
          const randomIndex = Math.floor(Math.random() * SCRAMBLE_CHARS.length);
          return SCRAMBLE_CHARS[randomIndex];
        })
        .join("");

      setDisplayText(nextText);

      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplayText(text);
        frameRef.current = null;
      }
    };

    frameRef.current = window.requestAnimationFrame(step);
  };

  const resetText = () => {
    stopAnimation();
    setDisplayText(text);
  };

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    if (triggerKey > 0) {
      triggerScramble();
    } else {
      resetText();
    }
  }, [triggerKey]);

  useEffect(() => {
    return () => stopAnimation();
  }, []);

  return (
    <span
      onMouseEnter={triggerKey === 0 ? triggerScramble : undefined}
      onMouseLeave={triggerKey === 0 ? resetText : undefined}
      onFocus={triggerKey === 0 ? triggerScramble : undefined}
      onBlur={triggerKey === 0 ? resetText : undefined}
      className={className}
    >
      {displayText}
    </span>
  );
}

function TypewriterHeadline() {
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (typedLength >= FULL_HEADLINE.length) return;

    const timer = window.setTimeout(() => {
      setTypedLength((prev) => prev + 1);
    }, 38);

    return () => window.clearTimeout(timer);
  }, [typedLength]);

  const topVisibleLength = Math.min(typedLength, TOP_HEADLINE.length);
  const bottomStartIndex = TOP_HEADLINE.length + 1;
  const bottomVisibleLength = Math.max(0, typedLength - bottomStartIndex);
  const isTyping = typedLength < FULL_HEADLINE.length;

  const visibleTop = TOP_HEADLINE.slice(0, topVisibleLength);
  const visibleBottom = BOTTOM_HEADLINE.slice(0, bottomVisibleLength);

  return (
    <h1 className="relative mt-4 text-2xl font-black leading-tight tracking-wide text-slate-900 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl">
      <span aria-hidden="true" className="pointer-events-none invisible block">
        {TOP_HEADLINE}
        <br />
        <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-300">
          {BOTTOM_HEADLINE}
        </span>
      </span>

      <span className="absolute inset-0 block">
        <span>{visibleTop}</span>
        {typedLength > TOP_HEADLINE.length && (
          <>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-300">
              {visibleBottom}
            </span>
          </>
        )}
        <span
          aria-hidden="true"
          className={`ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] bg-blue-500 align-baseline dark:bg-blue-400 ${
            isTyping
              ? "animate-pulse"
              : "opacity-0 transition-opacity duration-500"
          }`}
        />
      </span>
    </h1>
  );
}

export default function Hero() {
  return (
    <section
      className={`${orbitron.className} relative overflow-hidden bg-slate-50 transition-colors duration-300 dark:bg-[#0b0e14]`}
    >
      <div className="pointer-events-none absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-400/25 blur-[140px] dark:bg-blue-600/20" />
      <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-blue-300/25 blur-[140px] dark:bg-blue-500/15" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sky-300/25 blur-[140px] dark:bg-blue-400/10" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-24 pt-12 lg:pt-16">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-1 flex w-full items-center justify-center lg:justify-start">
              <div className="group relative inline-flex cursor-pointer items-center justify-center rounded-3xl p-2 transition-transform duration-300 ease-out hover:-translate-y-1">
                <div className="pointer-events-none absolute inset-2 rounded-3xl bg-blue-500/0 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-blue-500/20 dark:group-hover:bg-blue-400/25" />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 -left-1/3 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[125%] group-hover:opacity-100"
                />

                <img
                  src="/logo/EsdsFavicon.png"
                  alt="ESDS"
                  className="relative block h-auto w-[300px] max-w-none shrink-0 object-contain object-center brightness-0 transition-all duration-300 ease-out group-hover:-rotate-1 group-hover:scale-[1.05] group-active:scale-[0.98] dark:brightness-100 dark:group-hover:drop-shadow-[0_0_24px_rgba(96,165,250,0.45)] sm:w-[380px] md:w-[440px] lg:w-[520px] lg:object-left"
                />
              </div>
            </div>

            <TypewriterHeadline />

            <p className="mt-6 max-w-xl text-sm leading-relaxed tracking-normal text-slate-600 dark:text-slate-400 sm:text-base sm:leading-8">
              ESDS Swaps enables you to swap both stock and crypto assets across
              blockchains quickly and securely, with low fees and optimal
              liquidity.
            </p>

            <div className="mt-10 flex flex-col flex-wrap gap-4 sm:flex-row">
              <Link href="/swap" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="h-12 w-full border-0 bg-gradient-to-r from-blue-600 to-blue-500 px-8 font-semibold tracking-wider text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02] hover:from-blue-500 hover:to-blue-400 hover:text-white hover:shadow-blue-500/35 active:scale-[0.98] dark:from-blue-500 dark:to-blue-400 dark:text-white sm:w-auto"
                >
                  <ScrambleLabel
                    text="Launch App"
                    className="inline-block min-w-[8.5ch] text-center"
                  />
                  <ArrowUpRight size={17} />
                </Button>
              </Link>

              <a href="#features" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full border-slate-300 bg-transparent px-8 font-semibold tracking-wider text-slate-900 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-800/60 dark:text-white dark:hover:border-blue-500 dark:hover:bg-blue-500 dark:hover:text-white sm:w-auto"
                >
                  Learn More
                </Button>
              </a>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:mt-0">
            {STATS.map((item) => (
              <StatCard
                key={item.label}
                title={item.label}
                value={item.value}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface StatCardProps {
  title: string;
  value: string;
}

function StatCard({ title, value }: StatCardProps) {
  const [scrambleTick, setScrambleTick] = useState(0);

  return (
    <div
      tabIndex={0}
      onMouseEnter={() => setScrambleTick((prev) => prev + 1)}
      onMouseLeave={() => setScrambleTick(0)}
      onFocus={() => setScrambleTick((prev) => prev + 1)}
      onBlur={() => setScrambleTick(0)}
      className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/60 hover:bg-white dark:border-slate-800/60 dark:bg-[#131823]/80 dark:shadow-none dark:hover:border-blue-500/40 dark:hover:bg-[#131823] sm:rounded-3xl sm:p-8"
    >
      <p className="text-xs tracking-wide text-slate-500 dark:text-slate-400 sm:text-sm">
        {title}
      </p>
      <h2 className="mt-2 text-xl font-bold tracking-wide text-slate-900 dark:text-white sm:mt-4 sm:text-2xl lg:text-3xl">
        <ScrambleLabel text={value} triggerKey={scrambleTick} />
      </h2>
    </div>
  );
}