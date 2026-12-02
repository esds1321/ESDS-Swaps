"use client";

import Link from "next/link";
import { Orbitron } from "next/font/google";
import {
  FaDiscord,
  FaGithub,
  FaTelegram,
  FaXTwitter,
} from "react-icons/fa6";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const PRODUCT = [
  {
    name: "Swaps",
    href: "/swap",
  },
  {
    name: "Liquidity Pool",
    href: "/pool",
  },
  {
    name: "AI Agency",
    href: "/ai",
  },

  {
    name: "Prediction",
    href: "/prediction",
  },

    {
    name: "Pay",
    href: "/pay",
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
    href: "https://github.com/esds1321",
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
    href: "/privacys",
  },
  {
    name: "Terms of Service",
    href: "/terms",
  },
  {
    name: "ESDS Pay Partners",
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer
      className={`
        ${orbitron.className}
        border-t
        border-slate-200
        bg-slate-50
        transition-colors
        duration-300
        dark:border-white/10
        dark:bg-[#040712]
      `}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              aria-label="ESDS Home"
              className="inline-flex items-center transition-opacity hover:opacity-90"
            >
              <img
                src="/logo/EsdsFavicon.png"
                alt="ESDS"
                className="block h-12 w-auto max-w-none shrink-0 object-contain object-left sm:h-16 lg:h-20"
              />
            </Link>

            <p className="mt-4 max-w-md text-xs leading-6 tracking-normal text-slate-600 dark:text-slate-400 sm:mt-6 sm:text-sm sm:leading-7 lg:text-base lg:leading-8">
              ESDS Swaps is a next-generation cross-chain DEX aggregator powered
              by Delora Protocol, connecting crypto and tokenized stock markets
              with optimized liquidity, competitive rates, and seamless swaps
              across multiple blockchains.
            </p>

            {/* Social Grid */}
            <div className="mt-6 grid w-fit grid-cols-4 gap-2.5 sm:mt-8 sm:gap-3">
              <SocialButton
                href="https://x.com/esds1321"
                label="X"
                icon={<FaXTwitter size={17} />}
              />
              <SocialButton
                href="https://discord.gg/esds1321"
                label="Discord"
                icon={<FaDiscord size={17} />}
              />
              <SocialButton
                href="https://github.com/esds1321"
                label="GitHub"
                icon={<FaGithub size={17} />}
              />
              <SocialButton
                href="https://t.me/Esds1321"
                label="Telegram"
                icon={<FaTelegram size={17} />}
              />
            </div>
          </div>

          {/* Links Grid: 3 kolom di mobile, menyatu di grid 5 kolom desktop */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:col-span-3 lg:gap-10">
            <FooterColumn title="Product" items={PRODUCT} />
            <FooterColumn title="Resources" items={RESOURCES} />
            <FooterColumn title="Company" items={COMPANY} />
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center transition-colors dark:border-white/10 sm:mt-12 sm:pt-8 lg:mt-20">
          <p className="text-[11px] tracking-wider text-slate-500 sm:text-xs">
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
      <h3 className="mb-3 text-xs font-bold tracking-wider text-slate-900 dark:text-white sm:mb-5 sm:text-sm lg:mb-6 lg:text-base">
        {title}
      </h3>
      <ul className="grid grid-cols-1 gap-2 sm:gap-3 lg:gap-4">
        {items.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <li key={item.name}>
              <Link
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="block break-words text-[11px] font-medium tracking-wide text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400 sm:text-xs lg:text-sm"
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface SocialButtonProps {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function SocialButton({ href, label, icon }: SocialButtonProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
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
        sm:h-11
        sm:w-11
      "
    >
      {icon}
    </Link>
  );
}