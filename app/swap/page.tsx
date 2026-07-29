import Navbar from "@/app/features/Component/layout/Navbar";
import SwapCard from "@/app/features/Component/Swaps/SwapCard";
import ConsentProvider from "@/app/features/Component/privacy/consent/ConsentProvider";

export default function SwapPage() {
  return (
    <ConsentProvider>
      <main
        className="
          min-h-screen
          bg-slate-50
          text-slate-900
          transition-colors
          duration-300
          dark:bg-[#050816]
          dark:text-white
        "
      >
        <Navbar />

        <div
          className="
            flex
            min-h-[80vh]
            items-start
            justify-center
            px-0
            pt-0
            md:items-center
            md:px-6
            md:pt-24
          "
        >
          <SwapCard />
        </div>
      </main>
    </ConsentProvider>
  );
}