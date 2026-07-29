"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import { ChevronDown } from "lucide-react";

interface AccordionContextType {
  value: string | null;
  setValue: (value: string | null) => void;
}

const AccordionContext =
  createContext<AccordionContextType | null>(null);

interface AccordionProps {
  children: ReactNode;
  type?: "single";
  collapsible?: boolean;
  className?: string;
}

export function Accordion({
  children,
  className,
}: AccordionProps) {
  const [value, setValue] =
    useState<string | null>(null);

  return (
    <AccordionContext.Provider
      value={{
        value,
        setValue,
      }}
    >
      <div className={className}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export function AccordionItem({
  value,
  children,
  className,
}: AccordionItemProps) {
  return (
    <div
      data-value={value}
      className={className}
    >
      {children}
    </div>
  );
}

interface AccordionTriggerProps {
  children: ReactNode;
  className?: string;
}

export function AccordionTrigger({
  children,
  className,
}: AccordionTriggerProps) {
  const ctx = useContext(AccordionContext);

  if (!ctx) return null;

  const parent =
    (children as any)?.props?.parentValue;

  const open =
    ctx.value === parent;

  return (
    <button
      onClick={() =>
        ctx.setValue(
          open ? null : parent
        )
      }
      className={`flex w-full items-center justify-between ${className}`}
    >
      <span>{children}</span>

      <ChevronDown
        className={`transition ${
          open
            ? "rotate-180"
            : ""
        }`}
      />
    </button>
  );
}

interface AccordionContentProps {
  children: ReactNode;
  className?: string;
}

export function AccordionContent({
  children,
  className,
}: AccordionContentProps) {
  const ctx = useContext(AccordionContext);

  if (!ctx) return null;

  const parent =
    (children as any)?.props?.parentValue;

  if (ctx.value !== parent)
    return null;

  return (
    <div className={className}>
      {children}
    </div>
  );
}