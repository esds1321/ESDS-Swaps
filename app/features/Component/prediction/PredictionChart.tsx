"use client";

import { useId, useMemo, useState } from "react";
import { Orbitron } from "next/font/google";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Info,
  TrendingUp,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

type PredictionChartProps = {
  ticker?: string;
  company?: string;
  yesProbability?: number;
};

type TimeRange = "1D" | "1W" | "1M" | "3M" | "1Y";

type ChartPoint = {
  value: number;
  label: string;
};

const ranges: TimeRange[] = ["1D", "1W", "1M", "3M", "1Y"];

// Illustrative probability history. Replace with API data later.
const demoChartData: Record<TimeRange, ChartPoint[]> = {
  "1D": [
    { value: 54, label: "09:00" },
    { value: 56, label: "10:00" },
    { value: 53, label: "11:00" },
    { value: 58, label: "12:00" },
    { value: 57, label: "13:00" },
    { value: 60, label: "14:00" },
    { value: 58, label: "15:00" },
    { value: 62, label: "16:00" },
    { value: 60, label: "17:00" },
    { value: 64, label: "18:00" },
    { value: 61, label: "19:00" },
    { value: 62, label: "20:00" },
  ],
  "1W": [
    { value: 35, label: "Mon" },
    { value: 38, label: "Tue" },
    { value: 36, label: "Wed" },
    { value: 42, label: "Thu" },
    { value: 40, label: "Fri" },
    { value: 46, label: "Sat" },
    { value: 44, label: "Sun" },
    { value: 51, label: "Mon" },
    { value: 48, label: "Tue" },
    { value: 55, label: "Wed" },
    { value: 59, label: "Thu" },
    { value: 62, label: "Fri" },
  ],
  "1M": [
    { value: 30, label: "01" },
    { value: 34, label: "03" },
    { value: 32, label: "05" },
    { value: 39, label: "07" },
    { value: 37, label: "09" },
    { value: 43, label: "11" },
    { value: 41, label: "13" },
    { value: 48, label: "15" },
    { value: 45, label: "17" },
    { value: 53, label: "19" },
    { value: 57, label: "21" },
    { value: 62, label: "30" },
  ],
  "3M": [
    { value: 24, label: "Sep" },
    { value: 29, label: "Sep" },
    { value: 27, label: "Oct" },
    { value: 35, label: "Oct" },
    { value: 32, label: "Oct" },
    { value: 40, label: "Oct" },
    { value: 38, label: "Nov" },
    { value: 45, label: "Nov" },
    { value: 48, label: "Nov" },
    { value: 54, label: "Nov" },
    { value: 59, label: "Dec" },
    { value: 62, label: "Dec" },
  ],
  "1Y": [
    { value: 18, label: "Jan" },
    { value: 23, label: "Feb" },
    { value: 21, label: "Mar" },
    { value: 30, label: "Apr" },
    { value: 28, label: "May" },
    { value: 37, label: "Jun" },
    { value: 35, label: "Jul" },
    { value: 43, label: "Aug" },
    { value: 47, label: "Sep" },
    { value: 53, label: "Oct" },
    { value: 58, label: "Nov" },
    { value: 62, label: "Dec" },
  ],
};

const clampProbability = (value: number) =>
  Math.min(100, Math.max(0, value));

export default function PredictionChart({
  ticker = "AAPL",
  company = "Apple Inc.",
  yesProbability = 62,
}: PredictionChartProps) {
  const [range, setRange] = useState<TimeRange>("1M");
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  const gradientId = useId().replace(/:/g, "");

  const probability = clampProbability(
    Number.isFinite(yesProbability) ? yesProbability : 50
  );

  const values = useMemo(() => {
    const source = demoChartData[range];
    const lastValue = source[source.length - 1].value;

    // Keep the demo chart's final point aligned with the market probability.
    const difference = probability - lastValue;

    return source.map((point, index) => ({
      ...point,
      value: clampProbability(
        point.value + difference * (index / (source.length - 1))
      ),
    }));
  }, [range, probability]);

  const chart = useMemo(() => {
    const width = 720;
    const height = 250;
    const paddingTop = 15;
    const paddingBottom = 15;
    const usableHeight = height - paddingTop - paddingBottom;

    const coordinates = values.map((point, index) => {
      const x = (index / (values.length - 1)) * width;
      const y =
        paddingTop + ((100 - point.value) / 100) * usableHeight;

      return { x, y, ...point };
    });

    const linePath = coordinates
      .map(
        (point, index) =>
          `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
      )
      .join(" ");

    const areaPath = [
      linePath,
      `L ${width} ${height}`,
      `L 0 ${height}`,
      "Z",
    ].join(" ");

    const referenceY =
      paddingTop + ((100 - 50) / 100) * usableHeight;

    return {
      coordinates,
      linePath,
      areaPath,
      referenceY,
      width,
      height,
    };
  }, [values]);

  const firstValue = values[0].value;
  const currentValue = probability;
  const change = currentValue - firstValue;

  const activePoint =
    selectedPoint === null
      ? chart.coordinates[chart.coordinates.length - 1]
      : chart.coordinates[selectedPoint];

  const changeIsPositive = change >= 0;

  return (
    <section className={`${orbitron.className} w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0c1220] sm:p-6`}>
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-blue-500/10 px-2.5 py-1 text-xs font-bold text-blue-500">
              {ticker}
            </span>

            <span className="text-xs text-slate-500 dark:text-slate-400">
              {company}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight">
              {probability.toFixed(1)}%
            </h2>

            <span
              className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${
                changeIsPositive
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-red-500/10 text-red-500"
              }`}
            >
              {changeIsPositive ? (
                <ArrowUpRight size={14} />
              ) : (
                <ArrowDownRight size={14} />
              )}

              {changeIsPositive ? "+" : ""}
              {change.toFixed(1)} pp
            </span>
          </div>

          <p className="mt-1 text-xs text-slate-400">
            Current YES probability · Illustrative data
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-600 dark:text-amber-400">
          <Activity size={14} />
          DEMO DATA
        </div>
      </div>

      {/* Chart controls */}
      <div className="mt-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold">Probability history</p>
          <p className="mt-1 text-xs text-slate-400">
            YES probability over time
          </p>
        </div>

        <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#080d18]">
          {ranges.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setRange(item);
                setSelectedPoint(null);
              }}
              aria-pressed={range === item}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                range === item
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span>Probability</span>
          <span>
            Selected: {activePoint.value.toFixed(1)}%
            {selectedPoint !== null && ` · ${activePoint.label}`}
          </span>
        </div>

        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label={`${ticker} YES probability history for ${range}`}
          >
            <defs>
              <linearGradient
                id={gradientId}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#3b82f6"
                  stopOpacity="0.25"
                />
                <stop
                  offset="100%"
                  stopColor="#3b82f6"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {[0, 25, 50, 75, 100].map((value) => {
              const y = 15 + ((100 - value) / 100) * 220;

              return (
                <g key={value}>
                  <line
                    x1="0"
                    y1={y}
                    x2="720"
                    y2={y}
                    stroke="currentColor"
                    opacity={value === 50 ? 0.2 : 0.08}
                    strokeDasharray="5 6"
                  />

                  <text
                    x="4"
                    y={y - 5}
                    fill="currentColor"
                    opacity="0.45"
                    fontSize="11"
                  >
                    {value}%
                  </text>
                </g>
              );
            })}

            {/* 50% reference line */}
            <line
              x1="0"
              y1={chart.referenceY}
              x2="720"
              y2={chart.referenceY}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="4 5"
              opacity="0.6"
            />

            <path
              d={chart.areaPath}
              fill={`url(#${gradientId})`}
            />

            <path
              d={chart.linePath}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {chart.coordinates.map((point, index) => (
              <g key={`${range}-${index}`}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={selectedPoint === index ? 9 : 5}
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="15"
                  fill="transparent"
                  className="cursor-pointer"
                  onClick={() => setSelectedPoint(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedPoint(index);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${point.label}: ${point.value.toFixed(1)} percent`}
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>{values[0].label}</span>
          <span>{values[Math.floor(values.length / 2)].label}</span>
          <span>{values[values.length - 1].label}</span>
        </div>
      </div>

      {/* Probability cards */}
      <div className="mt-7 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <TrendingUp size={14} className="text-emerald-500" />
            YES probability
          </div>

          <p className="mt-2 text-2xl font-bold text-emerald-500">
            {probability.toFixed(1)}%
          </p>
        </div>

        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <TrendingUp
              size={14}
              className="rotate-180 text-red-500"
            />
            NO probability
          </div>

          <p className="mt-2 text-2xl font-bold text-red-500">
            {(100 - probability).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />

        <p className="text-[11px] leading-5 text-slate-500 dark:text-slate-400">
          This chart displays illustrative prediction probabilities,
          not the underlying stock price. Historical points are
          simulated and are not live exchange or oracle data.
        </p>
      </div>
    </section>
  );
}