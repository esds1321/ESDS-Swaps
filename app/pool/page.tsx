"use client";

import ConsentProvider from "@/app/features/Component/privacy/consent/ConsentProvider";
import PoolPage from "@/app/features/Component/pool/poolpage";

export default function Page() {
  return (
    <ConsentProvider>
      <PoolPage />
    </ConsentProvider>
  );
}