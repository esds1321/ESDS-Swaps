"use client";

import ConsentWizard from "../ConsentWizard";

interface Props {
  open: boolean;
  onAccept: () => void;
}

export default function ConsentModal({
  open,
  onAccept,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-[99999]
        flex
        items-center
        justify-center
        bg-black/80
        backdrop-blur-xl
        p-6
      "
    >
      <div
        className="
          flex
          h-[90vh]
          w-full
          max-w-5xl
          flex-col
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-[#070B14]
          shadow-[0_30px_80px_rgba(0,0,0,0.65)]
        "
      >
        {/* Header */}

        <header
          className="
            shrink-0
            border-b
            border-white/10
            px-8
            py-5
          "
        >
          <p
            className="
              text-xs
              font-semibold
              uppercase
              tracking-[0.28em]
              text-zinc-500
            "
          >
            Legal Documents
          </p>

          <p className="mt-1 text-sm text-zinc-400">
            Please review the required documents before continuing.
          </p>
        </header>

        {/* Content */}

        <main
          className="
            flex
            flex-1
            min-h-0
            flex-col
            px-8
            py-6
          "
        >
          <ConsentWizard
            onAccept={onAccept}
          />
        </main>
      </div>
    </div>
  );
}