"use client";

import { useChains } from "@/app/features/Component/hooks/useChain";

export default function TestChains() {
  const { data, isLoading, error } = useChains();

  if (isLoading) return <p>Loading...</p>;

  if (error) {
    return (
      <pre>{JSON.stringify(error, null, 2)}</pre>
    );
  }

  return (
    <pre>
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}