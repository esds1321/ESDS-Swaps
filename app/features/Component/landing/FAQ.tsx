"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/features/Component/Swaps/ui/accordion";

const FAQS = [
  {
    question: "What is ESDS Swap?",
    answer:
      "ESDS Swap is a cross-chain DEX aggregator that enables users to swap assets across blockchains via the Delora Protocol with the best liquidity..",
  },
  {
    question: "Which blockchains are supported?",
    answer:
      "Currently, ESDS Swap supports Ethereum, Base, Arbitrum, Polygon, BNB Chain, and other networks that will continue to be added..",
  },
  {
    question: "Is ESDS Swap secure?",
    answer:
      "Yes. All transactions are executed directly through the user's wallet using trusted smart contracts. ESDS Swap never holds user assets..",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No. You simply need to connect a wallet such as MetaMask, Rabby, or WalletConnect to start swapping.",
  },
  {
    question: "How does AI Agency help me?",
    answer:
      "AI Agency helps analyze wallets, discover tokens, analyze smart contracts, and analyze trading in real-time.",
  },
  {
    question: "Are there any platform fees?",
    answer:
      "ESDS Swap focuses on cost efficiency. Users only pay network fees and liquidity provider fees based on the selected route..",
  },
];

export default function FAQ() {
  return (
    // PERBAIKAN: Mengubah warna background section untuk Light & Dark Mode
    <section
      id="faq"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#050816] py-16 lg:py-28 transition-colors duration-300"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 dark:bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-6">
        
        {/* Header Section */}
        <div className="mb-10 lg:mb-16 text-center">
          <span
            className="
              inline-block
              rounded-full
              border
              border-blue-500/30
              bg-blue-100
              dark:bg-blue-500/10
              px-4
              py-2
              text-xs
              sm:text-sm
              font-medium
              text-blue-700
              dark:text-blue-400
              transition-colors
            "
          >
            Frequently Asked Questions
          </span>

          {/* Judul dengan dukungan kontras warna di Light/Dark Mode */}
          <h2 className="mt-6 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Got Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed lg:leading-8 text-slate-600 dark:text-slate-400">
            Find answers to the most frequently asked questions
            about ESDS Swap and AI Agency.
          </p>
        </div>

        {/* Accordion Container */}
        <div
          className="
            rounded-2xl
            lg:rounded-3xl
            border
            border-slate-200
            dark:border-white/10
            bg-white
            dark:bg-slate-900/70
            p-1
            sm:p-3
            backdrop-blur-xl
            shadow-sm
            dark:shadow-none
            transition-colors
          "
        >
          <Accordion
            type="single"
            collapsible
            className="w-full"
          >
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-slate-200 dark:border-white/10 last:border-0"
              >
                <AccordionTrigger 
                  className="
                    px-4 
                    py-4 
                    sm:px-6 
                    sm:py-5 
                    text-left 
                    text-sm 
                    sm:text-base 
                    lg:text-lg 
                    font-semibold 
                    text-slate-900 
                    dark:text-white 
                    hover:no-underline
                    transition-colors
                  "
                >
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent 
                  className="
                    px-4 
                    pb-4 
                    sm:px-6 
                    sm:pb-6 
                    text-xs 
                    sm:text-sm 
                    lg:text-base 
                    leading-relaxed 
                    lg:leading-8 
                    text-slate-600 
                    dark:text-slate-400
                  "
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}