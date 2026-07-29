"use client";

import { useState } from "react";

import ConsentTabs, {
  type ConsentTab,
} from "./ConsentTabs";

import ScrollGuard from "./ScrollGuard";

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
      className="
        flex
        h-full
        min-h-0
        flex-col
      "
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
          border-slate-200 dark:border-slate-800
          pt-5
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
              border-slate-300 dark:border-slate-700
              px-6
              py-3
              text-sm
              font-medium
              text-slate-700 dark:text-slate-300
              transition
              hover:border-slate-400 dark:hover:border-slate-500
              hover:bg-slate-100 dark:hover:bg-slate-800/60
              disabled:cursor-not-allowed
              disabled:opacity-40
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
                bg-cyan-500
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg shadow-cyan-500/20
                transition
                hover:bg-cyan-400
                disabled:cursor-not-allowed
                disabled:opacity-40
                disabled:shadow-none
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
                bg-cyan-500
                px-8
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg shadow-cyan-500/20
                transition
                hover:bg-cyan-400
                hover:scale-[1.02]
                hover:shadow-cyan-500/30
                disabled:cursor-not-allowed
                disabled:opacity-40
                disabled:shadow-none
                disabled:hover:scale-100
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