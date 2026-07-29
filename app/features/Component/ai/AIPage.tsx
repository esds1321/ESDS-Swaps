"use client";

import Navbar from "@/app/features/Component/layout/Navbar";
import AIChat from "./chat/AIChat";
import AICreditCard from "./dashboard/AICreditCard";

export default function AIPage() {
  return (
    <main
      className="
        flex
        h-dvh
        flex-col
        overflow-hidden
        bg-slate-50
        text-slate-900
        transition-colors
        dark:bg-[#050816]
        dark:text-white
      "
    >
      {/* ---------------------------------------------------------------- */}
      {/* Navbar */}
      {/* ---------------------------------------------------------------- */}

      <header className="shrink-0">
        <Navbar />
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Main */}
      {/* ---------------------------------------------------------------- */}

      <section
        className="
          flex
          min-h-0
          flex-1
          flex-col
          overflow-hidden
          px-3
          py-3
          md:px-5
          md:py-5
        "
      >
        <div
          className="
            mx-auto
            flex
            h-full
            w-full
            max-w-7xl
            flex-col
            gap-4
            overflow-hidden
          "
        >
          {/* ------------------------------------------------------------ */}
          {/* Desktop Credit Card */}
          {/* ------------------------------------------------------------ */}

          <div className="hidden md:block">
            <AICreditCard />
          </div>

          {/* ------------------------------------------------------------ */}
          {/* AI Chat */}
          {/* ------------------------------------------------------------ */}

          <div
            className="
              min-h-0
              flex-1
              overflow-hidden
            "
          >
            <AIChat />
          </div>
        </div>
      </section>
    </main>
  );
}