"use client";

import { useState, useMemo } from "react";
import { useAccount } from "wagmi";

import { getRemainingMessages } from "../access/aiQuota";
import { canUseAI } from "../access/aiAccess";

export function useAIAccess() {
  const { address, isConnected } = useAccount();

  const [showConnectWallet, setShowConnectWallet] =
    useState(false);

  const [showPayment, setShowPayment] =
    useState(false);

  const remaining = useMemo(
    () => getRemainingMessages(address ?? ""),
    [address]
  );

  function checkAccess() {
    //---------------------------------------------------
    // Wallet belum connect
    //---------------------------------------------------

    if (!isConnected) {
      setShowConnectWallet(true);

      return false;
    }

    //---------------------------------------------------
    // Quota habis
    //---------------------------------------------------

    if (!canUseAI()) {
      setShowPayment(true);

      return false;
    }

    //---------------------------------------------------
    // OK
    //---------------------------------------------------

    return true;
  }

  return {
    remaining,

    checkAccess,

    showConnectWallet,
    setShowConnectWallet,

    showPayment,
    setShowPayment,
  };
}