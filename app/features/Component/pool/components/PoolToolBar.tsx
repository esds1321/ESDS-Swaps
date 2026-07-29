"use client";

import PoolSearch from "./PoolSearch";
import PoolFilter from "./PoolFilter";

export default function PoolToolbar() {
  return (
    <div
      className="
        space-y-5
        rounded-3xl
        border
        border-white/10
        bg-slate-900/40
        p-6
        backdrop-blur-xl
      "
    >
      <PoolSearch />

      <PoolFilter />
    </div>
  );
}