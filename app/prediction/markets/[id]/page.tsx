
import Navbar from "@/app/features/Component/layout/Navbar";
import PredictionMarketDetail from "@/app/features/Component/prediction/PredictionMarketDetail";

export default async function PredictionMarketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050816] dark:text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PredictionMarketDetail marketId={id} />
      </div>
    </main>
  );
}
