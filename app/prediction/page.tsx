
import Navbar from "@/app/features/Component/layout/Navbar";
import PredictionDashboard from "@/app/features/Component/prediction/PredictionDashboard";

export default function PredictionPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050816] dark:text-white">
      <Navbar />
      <PredictionDashboard />
    </main>
  );
}
