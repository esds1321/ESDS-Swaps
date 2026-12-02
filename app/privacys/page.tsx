"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";
import LandingNavbar from "@/app/features/Component/landing/LandingNavbar";
import PrivacyContent from "@/app/features/Component/privacy/content/PrivacyContent";
import RiskContent from "@/app/features/Component/privacy/content/RiskContent";
import TermsContent from "@/app/features/Component/privacy/content/TermsContent";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export type ConsentTab = "privacy" | "risk" | "terms";

const TABS: Array<{ id: ConsentTab; label: string }> = [
  { id: "privacy", label: "Privacy Policy" },
  { id: "risk", label: "Risk Disclosure" },
  { id: "terms", label: "Terms of Service" },
];

const CONTENT: Record<ConsentTab, { title: string; description: string }> = {
  privacy: {
    title: "Privacy Policy",
    description:
      "Learn how ESDS Swap collects, uses, stores, and protects your information while interacting with the protocol.",
  },
  risk: {
    title: "Risk Disclosure",
    description:
      "Please understand the financial and technical risks associated with decentralized finance before using ESDS Swap.",
  },
  terms: {
    title: "Terms of Service",
    description:
      "Review the legal terms, responsibilities, and conditions that govern your use of ESDS Swap.",
  },
};

export default function PrivacyPage() {
  const [activeTab, setActiveTab] = useState<ConsentTab>("privacy");
  const current = CONTENT[activeTab];

  return (
    <div
      className={`${orbitron.className} min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050816] dark:text-white`}
    >
      <LandingNavbar />

      <main className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col">
          {/* Navigation Tabs */}
          <div className="mb-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25 dark:bg-blue-500"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/60 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Header */}
          <header className="mb-8 border-b border-slate-200 pb-6 transition-colors dark:border-slate-800/60">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600 transition-colors dark:text-blue-400">
              User agreement and privacy policy
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-4xl">
              {current.title}
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 transition-colors dark:text-slate-400 sm:text-base">
              {current.description}
            </p>
          </header>

          {/* Dynamic Content */}
          <div className="flex-1">
            {activeTab === "privacy" && <PrivacyContent />}
            {activeTab === "risk" && <RiskContent />}
            {activeTab === "terms" && <TermsContent />}
          </div>
        </div>
      </main>
    </div>
  );
}