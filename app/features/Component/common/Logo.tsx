"use client";

import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      {/* Ikon Logo */}
      <Image
        src="/logo/esdsNews.svg"
        alt="ESDS Logo"
        width={200}
        height={200}
        priority
        className="object-contain"
      />

      {/* Teks Logo - Disesuaikan agar lebih proporsional */}

    </div>
  );
}