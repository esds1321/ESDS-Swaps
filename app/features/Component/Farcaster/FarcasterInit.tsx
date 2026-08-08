"use client";

import { useEffect } from "react";
import { sdk } from "@farcaster/miniapp-sdk";

export default function FarcasterInit() {
  useEffect(() => {
    const init = async () => {
      try {
        await sdk.actions.ready();
        console.log("Farcaster Mini App initialized");
      } catch (error) {
        console.log("Not running inside Farcaster:", error);
      }
    };

    init();
  }, []);

  return null;
}