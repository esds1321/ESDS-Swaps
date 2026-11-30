
import Navbar from "@/app/features/Component/layout/Navbar";
import PredictionHistory from "@/app/features/Component/prediction/PredictionHistory";

export default function PredictionHistoryPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050816] dark:text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PredictionHistory />
      </div>
    </main>
  );
}
