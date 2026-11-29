"use client";

import Link from "next/link";

import {
  FaDiscord,
  FaGithub,
  FaTelegram,
  FaXTwitter,
} from "react-icons/fa6";

const PRODUCT = [
  {
    name: "Swap",
    href: "/swap",
  },
  {
    name: "AI Agency",
    href: "/ai",
  },
  {
    name: "Pool",
    href: "/pool",
  },
  {
    name: "Roadmap",
    href: "/roadmap",
  },
];

const RESOURCES = [
  {
    name: "Documentation",
    href: "https://snowy-spider-404.notion.site/ESDS-Swaps-3a65097b447980f2a240cf898bd51e62",
  },
  {
    name: "API",
    href: "https://snowy-spider-404.notion.site/API-3a65097b447980b596f8f8c56e6da0ae",
  },
  {
    name: "GitHub",
    href: "https://github.com",
  },
  {
    name: "FAQ",
    href: "#faq",
  },
];

const COMPANY = [
  {
    name: "About",
    href: "#",
  },
  {
    name: "Contact",
    href: "#",
  },
  {
    name: "Privacy Policy",
    href: "#",
  },
  {
    name: "Terms of Service",
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 transition-colors duration-300 dark:border-white/10 dark:bg-[#040712]">
      {/* PERBAIKAN: Mengubah py-20 menjadi py-12 di mobile agar tidak terlalu renggang */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-20">
        {/* PERBAIKAN: Mengurangi gap dari 14 menjadi 10 di mobile */}
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              aria-label="ESDS Home"
              className="inline-flex items-center transition-opacity hover:opacity-90"
            >
              <img
                src="/logo/NewESDS.png"
                alt="ESDS"
                className="block h-16 w-auto max-w-none shrink-0 object-contain object-left sm:h-20 lg:h-24"
              />
            </Link>

            <p className="mt-6 max-w-md leading-8 text-slate-600 dark:text-slate-400">
              ESDS Swap is a next-generation Cross-Chain DEX Aggregator
              powered by Delora Protocol. Fast, secure and optimized to
              deliver the best liquidity across multiple blockchains.
            </p>

            <div className="mt-8 flex gap-4">
              <SocialButton
                href="https://x.com/esds1321"
                icon={<FaXTwitter size={18} />}
              />
              <SocialButton
                href="https://discord.gg/esds1321"
                icon={<FaDiscord size={18} />}
              />
              <SocialButton
                href="https://github.com"
                icon={<FaGithub size={18} />}
              />
              <SocialButton
                href="https://t.me"
                icon={<FaTelegram size={18} />}
              />
            </div>
          </div>

          <FooterColumn title="Product" items={PRODUCT} />
          <FooterColumn title="Resources" items={RESOURCES} />
          <FooterColumn title="Company" items={COMPANY} />
        </div>

        {/* PERBAIKAN UTAMA: Menghapus div bersarang ganda. Margin mt diubah menjadi mt-12 untuk mobile, mt-20 untuk desktop */}
        <div className="mt-12 border-t border-slate-200 pt-8 text-center transition-colors dark:border-white/10 lg:mt-20">
          <p className="text-sm text-slate-500">
            © 2026 ESDS Swaps. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  items: {
    name: string;
    href: string;
  }[];
}

function FooterColumn({ title, items }: FooterColumnProps) {
  return (
    <div>
      <h3 className="mb-6 font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>
      <div className="space-y-4">
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="block text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

interface SocialButtonProps {
  href: string;
  icon: React.ReactNode;
}

function SocialButton({ href, icon }: SocialButtonProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        border
        border-slate-200
        bg-white
        text-slate-600
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-500/40
        hover:bg-slate-100
        hover:text-cyan-600
        dark:border-white/10
        dark:bg-slate-900
        dark:text-slate-400
        dark:hover:bg-slate-800
        dark:hover:text-white
      "
    >
      {icon}
    </Link>
  );
}