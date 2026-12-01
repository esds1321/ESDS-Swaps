"use client";

import { Orbitron } from "next/font/google";
import PrivacyContent from "./content/PrivacyContent";
import RiskContent from "./content/RiskContent";
import TermsContent from "./content/TermsContent";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export type ConsentTab =
  | "privacy"
  | "risk"
  | "terms";

interface ConsentTabsProps {
  active: ConsentTab;
}

const CONTENT = {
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
} as const;

export default function ConsentTabs({
  active,
}: ConsentTabsProps) {
  const current = CONTENT[active];

  return (
    <div className={`${orbitron.className} flex h-full flex-col`}>
      {/* Header */}
      <header className="mb-8 border-b border-slate-200 pb-6 transition-colors dark:border-slate-800/60">
        <span
          className="
            text-xs
            font-semibold
            uppercase
            tracking-[0.25em]
            text-blue-600
            transition-colors
            dark:text-blue-400
          "
        >
          User agreement and privacy policy
        </span>

        <h2
          className="
            mt-3
            text-3xl
            font-bold
            tracking-tight
            text-slate-900
            transition-colors
            dark:text-white
          "
        >
          {current.title}
        </h2>

        <p
          className="
            mt-3
            max-w-3xl
            text-sm
            leading-7
            text-slate-600
            transition-colors
            dark:text-slate-400
          "
        >
          {current.description}
        </p>
      </header>

      {/* Content */}
      <div className="flex-1">
        {active === "privacy" && (
          <PrivacyContent />
        )}

        {active === "risk" && (
          <RiskContent />
        )}

        {active === "terms" && (
          <TermsContent />
        )}
      </div>
    </div>
  );
}