"use client";

import { Orbitron } from "next/font/google";
import LandingNavbar from "@/app/features/Component/landing/LandingNavbar";

import RoadmapHero from "./RoadmapHero";
import RoadmapTimeline from "./RoadmapTimeline";
import RoadmapProgress from "./RoadmapProgress";
import RoadmapVision from "./RoadmapVision";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function RoadmapPage() {
  return (
    <main
      className={`
        ${orbitron.className}
        min-h-screen
        bg-slate-50
        text-slate-900
        transition-colors
        duration-300
        dark:bg-[#0b0e14]
        dark:text-white
      `}
    >
      {/* Navigation */}
      <LandingNavbar />

      {/* Hero */}
      <RoadmapHero />

      {/* Timeline */}
      <section
        className="
          mx-auto
          max-w-7xl
          px-6
          py-24
        "
      >
        <RoadmapTimeline />
      </section>

      {/* Progress */}
      <section
        className="
          border-y
          border-slate-200
          bg-slate-100/70
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#131823]/60
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            py-24
          "
        >
          <RoadmapProgress />
        </div>
      </section>

      {/* Vision */}
      <section
        className="
          mx-auto
          max-w-7xl
          px-6
          py-24
        "
      >
        <RoadmapVision />
      </section>

      {/* Bottom spacing */}
      <div className="h-20" />
    </main>
  );
}