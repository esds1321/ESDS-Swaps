"use client";

import LandingNavbar from "@/app/features/Component/landing/LandingNavbar";

import RoadmapHero from "./RoadmapHero";
import RoadmapTimeline from "./RoadmapTimeline";
import RoadmapProgress from "./RoadmapProgress";
import RoadmapVision from "./RoadmapVision";

export default function RoadmapPage() {
  return (
    <main
      className="
        min-h-screen
        bg-slate-50
        dark:bg-[#050816]
        text-slate-900
        dark:text-white
        transition-colors
        duration-300
      "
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
          dark:border-white/10
          bg-slate-100/70
          dark:bg-white/[0.02]
          transition-colors
          duration-300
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