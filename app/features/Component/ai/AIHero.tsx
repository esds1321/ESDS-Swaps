"use client";

export default function AIHero() {
  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-800
        bg-gradient-to-r
        from-slate-900
        via-slate-900
        to-cyan-950
        p-10
      "
    >
      <span
        className="
          rounded-full
          bg-cyan-500/20
          px-3
          py-1
          text-sm
          text-cyan-400
        "
      >
        ESDS AI
      </span>

      <h1 className="mt-6 text-5xl font-bold text-white">
        AI Agency
      </h1>

      <p className="mt-5 max-w-2xl text-lg text-slate-400">
        AI assistant for DeFi, Trading,
        Portfolio, Wallet Analysis,
        Token Scanner and Blockchain Automation.
      </p>

      <button
        className="
          mt-8
          rounded-2xl
          bg-cyan-500
          px-8
          py-4
          font-semibold
          text-white
          transition
          hover:bg-cyan-400
        "
      >
        Launch AI
      </button>
    </section>
  );
}