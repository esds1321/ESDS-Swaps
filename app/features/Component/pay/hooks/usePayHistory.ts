"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import type {
  Payment,
  PaymentStatus,
  PaymentType,
} from "../types/payment";

export function usePayHistory() {
  const [history, setHistory] =
    useState<Payment[]>([
      {
        id: "TX001",

        merchantId:
          "MERCHANT-001",

        merchantName:
          "Coffee Paradise",

        invoiceId: "INV-001",

        amount: 50000,

        currency: "IDR",

        token: "USDT",

        network: "Base",

        method: "qr",

        type: "pay",

        walletAddress:
          "0x1234...5678",

        txHash:
          "0x91ad812bcff1",

        createdAt:
          new Date().toISOString(),

        completedAt:
          new Date().toISOString(),

        status: "success",
      },
      {
        id: "TX002",

        merchantId:
          "MERCHANT-002",

        merchantName:
          "ESDS Store",

        invoiceId: "INV-002",

        amount: 150000,

        currency: "IDR",

        token: "USDC",

        network: "Ethereum",

        method: "qr",

        type: "pay",

        walletAddress:
          "0x1234...5678",

        txHash:
          "0x84bc912ffe12",

        createdAt:
          new Date().toISOString(),

        status: "pending",
      },
    ]);

  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState<
    PaymentStatus | "all"
  >("all");

  const [
    typeFilter,
    setTypeFilter,
  ] = useState<
    PaymentType | "all"
  >("all");

  const filteredHistory =
    useMemo(() => {
      return history.filter(
        (item) => {
          const keyword =
            search.toLowerCase();

          const matchSearch =
            item.merchantName
              .toLowerCase()
              .includes(
                keyword,
              ) ||
            item.invoiceId
              .toLowerCase()
              .includes(
                keyword,
              );

          const matchStatus =
            statusFilter ===
            "all"
              ? true
              : item.status ===
                statusFilter;

          const matchType =
            typeFilter ===
            "all"
              ? true
              : item.type ===
                typeFilter;

          return (
            matchSearch &&
            matchStatus &&
            matchType
          );
        },
      );
    }, [
      history,
      search,
      statusFilter,
      typeFilter,
    ]);

  const totalPaid =
    useMemo(() => {
      return history
        .filter(
          (item) =>
            item.status ===
            "success",
        )
        .reduce(
          (
            sum,
            item,
          ) =>
            sum +
            item.amount,
          0,
        );
    }, [history]);

  const totalTransaction =
    history.length;

  const addHistory =
    useCallback(
      (
        payment: Payment,
      ) => {
        setHistory(
          (prev) => [
            payment,
            ...prev,
          ],
        );
      },
      [],
    );

  const removeHistory =
    useCallback(
      (id: string) => {
        setHistory(
          (prev) =>
            prev.filter(
              (
                item,
              ) =>
                item.id !==
                id,
            ),
        );
      },
      [],
    );

  const clearHistory =
    useCallback(() => {
      setHistory([]);
    }, []);

  const updateStatus =
    useCallback(
      (
        id: string,
        status: PaymentStatus,
      ) => {
        setHistory(
          (prev) =>
            prev.map(
              (
                item,
              ) =>
                item.id ===
                id
                  ? {
                      ...item,
                      status,
                      completedAt:
                        status ===
                        "success"
                          ? new Date().toISOString()
                          : item.completedAt,
                    }
                  : item,
            ),
        );
      },
      [],
    );

  return {
    history,

    filteredHistory,

    totalPaid,

    totalTransaction,

    search,

    statusFilter,

    typeFilter,

    setSearch,

    setStatusFilter,

    setTypeFilter,

    addHistory,

    removeHistory,

    clearHistory,

    updateStatus,
  };
}