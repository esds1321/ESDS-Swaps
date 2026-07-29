"use client";

const tools = [
  {
    icon: "👛",
    title: "Wallet Analyzer",
    description: "Analyze wallet balance, PnL, asset allocation, and transaction history.",
    button: "Analyze Wallet",
  },
  {
    icon: "📄",
    title: "Contract Audit",
    description: "Inspect smart contracts for vulnerabilities and security risks.",
    button: "Audit Contract",
  },
  {
    icon: "🪙",
    title: "Token Scanner",
    description: "Check token liquidity, holders, taxes, honeypot, and rug pull risks.",
    button: "Scan Token",
  },
  {
    icon: "📊",
    title: "Market Analyzer",
    description: "AI-powered market trend, sentiment, and price analysis.",
    button: "Analyze Market",
  },
];

export default function AITools() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">
          AI Tools
        </h2>

        <p className="mt-2 text-slate-400">
          Choose one of the AI tools below to start your analysis.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {tools.map((tool) => (
          <div
            key={tool.title}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-cyan-500 transition"
          >
            <div className="text-5xl">
              {tool.icon}
            </div>

            <h3 className="mt-5 text-2xl font-semibold text-white">
              {tool.title}
            </h3>

            <p className="mt-3 text-slate-400">
              {tool.description}
            </p>

            <button
              className="
                mt-6
                rounded-xl
                bg-cyan-500
                px-5
                py-3
                font-semibold
                text-white
                transition
                hover:bg-cyan-400
              "
            >
              {tool.button}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}