"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useAccount } from "wagmi";

import ConnectWalletModal from "../modal/ConnectWalletModal";
import PaymentModal from "../modal/PaymentModal";

export default function BuyCreditsButton() {
  const { isConnected } = useAccount();

  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  function handleClick() {
    if (!isConnected) {
      setShowWalletModal(true);
      return;
    }

    setShowPaymentModal(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-blue-600
          px-5
          py-3
          font-semibold
          text-white
          shadow-lg
          shadow-blue-500/20
          transition-all
          duration-300
          hover:scale-[1.02]
          hover:bg-blue-700
          active:scale-95
          dark:bg-blue-500
          dark:hover:bg-blue-400
        "
      >
        <Plus size={18} />
        Buy AI Credits
      </button>

      <ConnectWalletModal
        open={showWalletModal}
        onClose={() => setShowWalletModal(false)}
      />

      <PaymentModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
      />
    </>
  );
}