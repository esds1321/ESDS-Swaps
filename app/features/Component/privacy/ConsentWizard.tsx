"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";

import ConsentTabs, {
  type ConsentTab,
} from "./ConsentTabs";

import ScrollGuard from "./ScrollGuard";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Props {
  onAccept: () => void;
}

export default function ConsentWizard({
  onAccept,
}: Props) {
  const steps: ConsentTab[] = [
    "privacy",
    "risk",
    "terms",
  ];

  const [step, setStep] = useState(0);

  const [completedSteps, setCompletedSteps] =
    useState<boolean[]>([
      false,
      false,
      false,
    ]);

  const isFirstStep = step === 0;
  const isLastStep = step === steps.length - 1;

  const currentCompleted =
    completedSteps[step];

  function handleReachedBottom() {
    setCompletedSteps((prev) => {
      if (prev[step]) return prev;

      const next = [...prev];
      next[step] = true;

      return next;
    });
  }

  function next() {
    if (!currentCompleted) return;

    if (!isLastStep) {
      setStep((prev) => prev + 1);
    }
  }

  function back() {
    if (!isFirstStep) {
      setStep((prev) => prev - 1);
    }
  }

  return (
    <div
      className={`
        ${orbitron.className}
        flex
        h-full
        min-h-0
        flex-col
      `}
    >
      {/* Scrollable Content */}
      <div
        className="
          flex
          flex-1
          min-h-0
          flex-col
        "
      >
        <ScrollGuard
          key={step}
          onReachBottom={handleReachedBottom}
        >
          <ConsentTabs
            active={steps[step]}
          />
        </ScrollGuard>
      </div>

      {/* Footer */}
      <footer
        className="
          mt-4
          shrink-0
          border-t
          border-slate-200
          pt-5
          transition-colors
          dark:border-slate-800/60
        "
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={back}
            disabled={isFirstStep}
            className="
              rounded-xl
              border
              border-slate-200
              bg-white
              px-6
              py-3
              text-sm
              font-medium
              text-slate-700
              transition-all
              hover:border-blue-500/40
              hover:bg-blue-50/70
              hover:text-blue-600
              disabled:cursor-not-allowed
              disabled:opacity-40
              disabled:hover:border-slate-200
              disabled:hover:bg-white
              disabled:hover:text-slate-700
              dark:border-slate-800/60
              dark:bg-[#131823]
              dark:text-slate-300
              dark:hover:border-blue-500/40
              dark:hover:bg-blue-500/15
              dark:hover:text-blue-400
              dark:disabled:hover:border-slate-800/60
              dark:disabled:hover:bg-[#131823]
              dark:disabled:hover:text-slate-300
            "
          >
            Back
          </button>

          {!isLastStep ? (
            <button
              type="button"
              onClick={next}
              disabled={!currentCompleted}
              className="
                rounded-xl
                bg-gradient-to-r
                from-blue-600
                to-blue-400
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg
                shadow-blue-500/20
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:shadow-blue-500/35
                active:scale-[0.98]
                disabled:cursor-not-allowed
                disabled:opacity-40
                disabled:shadow-none
                disabled:hover:scale-100
                dark:from-blue-500
                dark:to-blue-400
              "
            >
              {currentCompleted
                ? "Next"
                : "Scroll to continue"}
            </button>
          ) : (
            <button
              type="button"
              onClick={onAccept}
              disabled={!currentCompleted}
              className="
                rounded-xl
                bg-gradient-to-r
                from-blue-600
                to-blue-400
                px-8
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg
                shadow-blue-500/20
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:shadow-blue-500/35
                active:scale-[0.98]
                disabled:cursor-not-allowed
                disabled:opacity-40
                disabled:shadow-none
                disabled:hover:scale-100
                dark:from-blue-500
                dark:to-blue-400
              "
            >
              {currentCompleted
                ? "Continue"
                : "Read to the bottom"}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}