"use client";

import { Orbitron } from "next/font/google";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/features/Component/Swaps/ui/accordion";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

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
    <section
      id="faq"
      className={`
        ${orbitron.className}
        relative
        overflow-hidden
        bg-slate-50
        py-16
        transition-colors
        duration-300
        dark:bg-[#050816]
        lg:py-28
      `}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-500/10" />

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Header Section */}
        <div className="mb-10 text-center lg:mb-16">
          <span
            className="
              inline-block
              rounded-full
              border
              border-blue-500/30
              bg-blue-100
              px-4
              py-2
              text-xs
              font-medium
              tracking-wider
              text-blue-700
              transition-colors
              dark:bg-blue-500/10
              dark:text-blue-400
              sm:text-sm
            "
          >
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-3xl font-black tracking-wide text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Got Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed tracking-normal text-slate-600 dark:text-slate-400 sm:text-sm lg:text-base lg:leading-8">
            Find answers to the most frequently asked questions
            about ESDS Swap and AI Agency.
          </p>
        </div>

        {/* Accordion Container */}
        <div
          className="
            rounded-2xl
            border
            border-slate-200
            bg-white
            p-1
            shadow-sm
            backdrop-blur-xl
            transition-colors
            dark:border-white/10
            dark:bg-slate-900/70
            dark:shadow-none
            sm:p-3
            lg:rounded-3xl
          "
        >
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-slate-200 last:border-0 dark:border-white/10"
              >
                <AccordionTrigger
                  className="
                    px-4
                    py-4
                    text-left
                    text-xs
                    font-semibold
                    tracking-wide
                    text-slate-900
                    transition-colors
                    hover:no-underline
                    dark:text-white
                    sm:px-6
                    sm:py-5
                    sm:text-sm
                    lg:text-base
                  "
                >
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent
                  className="
                    px-4
                    pb-4
                    text-xs
                    leading-relaxed
                    tracking-normal
                    text-slate-600
                    dark:text-slate-400
                    sm:px-6
                    sm:pb-6
                    sm:text-sm
                    lg:text-base
                    lg:leading-8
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