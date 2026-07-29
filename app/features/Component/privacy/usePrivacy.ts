"use client";

import { useEffect, useState } from "react";

import {
  acceptPrivacy,
  hasAcceptedPrivacy,
} from "./privacy-storage";

export function usePrivacy() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    setAccepted(hasAcceptedPrivacy());
  }, []);

  function accept() {
    acceptPrivacy();
    setAccepted(true);
  }

  return {
    accepted,
    accept,
  };
}