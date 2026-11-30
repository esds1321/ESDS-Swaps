
import Navbar from "@/app/features/Component/layout/Navbar";
import PredictionPlaceholder from "@/app/features/Component/prediction/PredictionPlaceholder";

export default function PredictionPortfolioPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050816] dark:text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PredictionPlaceholder
          title="My Portfolio"
          description="Track your prediction positions, estimated value, performance, and market exposure."
          icon="portfolio"
          status="Under Development"
        />
      </div>
    </main>
  );
}
