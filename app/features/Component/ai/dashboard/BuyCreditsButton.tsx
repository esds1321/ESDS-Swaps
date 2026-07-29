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

          bg-cyan-500

          px-5
          py-3

          font-semibold
          text-white

          shadow-lg

          transition-all

          hover:bg-cyan-400
          hover:scale-[1.02]
          hover:shadow-cyan-500/30

          active:scale-95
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