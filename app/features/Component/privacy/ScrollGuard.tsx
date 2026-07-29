"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

interface Props {
  children: React.ReactNode;
  onReachBottom: () => void;
}

export default function ScrollGuard({
  children,
  onReachBottom,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const [triggered, setTriggered] =
    useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const handleScroll = () => {
      if (triggered) return;

      const current = ref.current;

      if (!current) return;

      const scrollTop =
        current.scrollTop;

      const scrollHeight =
        current.scrollHeight;

      const clientHeight =
        current.clientHeight;

      if (
        scrollTop + clientHeight >=
        scrollHeight - 10
      ) {
        setTriggered(true);
        onReachBottom();
      }
    };

    element.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      },
    );

    return () => {
      element.removeEventListener(
        "scroll",
        handleScroll,
      );
    };
  }, [triggered, onReachBottom]);

  return (
    <div
      ref={ref}
      className="
        flex-1
        min-h-0
        overflow-y-auto
        pr-2
      "
    >
      {children}
    </div>
  );
}