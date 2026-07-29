"use client";

const services = [
  {
    icon: "🤖",
    title: "Trading AI",
    description:
      "Market analysis, token research, and AI-powered trading insights.",
  },
  {
    icon: "🛡️",
    title: "Security AI",
    description:
      "Detect scam contracts, honeypots, rug pulls, and risky tokens.",
  },
  {
    icon: "📈",
    title: "Portfolio AI",
    description:
      "Analyze wallet performance, PnL, and asset allocation.",
  },
  {
    icon: "💰",
    title: "Wallet Analyzer",
    description:
      "Track wallet activity, smart money, and transaction history.",
  },
  {
    icon: "🔍",
    title: "Token Scanner",
    description:
      "Inspect token contracts, holders, liquidity, and tokenomics.",
  },
  {
    icon: "⚡",
    title: "Automation",
    description:
      "Automate blockchain workflows and DeFi operations.",
  },
];

export default function AIService() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">
          AI Services
        </h2>

        <p className="mt-2 text-slate-400">
          Powerful AI tools for Web3, DeFi, and blockchain analysis.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500"
          >
            <div className="text-5xl">
              {service.icon}
            </div>

            <h3 className="mt-5 text-xl font-semibold text-white">
              {service.title}
            </h3>

            <p className="mt-3 text-slate-400">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}