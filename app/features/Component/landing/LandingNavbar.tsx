"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Orbitron } from "next/font/google";
import {
  ArrowUpRight,
  ChevronDown,
  Home,
  MapIcon,
  BookOpen,
  Code2,
} from "lucide-react";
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

function BrandMark({ sizeClass = "h-6 w-auto" }: { sizeClass?: string }) {
  return (
    <span className="inline-flex select-none items-center gap-2">
      <img
        src="/logo/EsdsFavicon.png"
        alt="ESDS"
        draggable={false}
        className={`
          ${sizeClass}
          shrink-0
          object-contain
          brightness-0
          transition-transform
          duration-300
          group-hover:scale-105
          dark:brightness-100
        `}
      />
    </span>
  );
}

const NAV_LINKS = [
  {
    label: "Home",
    href: "/",
    icon: Home,
    external: false,
  },
  {
    label: "Roadmap",
    href: "/roadmap",
    icon: MapIcon,
    external: false,
  },
  {
    label: "Docs",
    href: "https://snowy-spider-404.notion.site/ESDS-Swaps-3a65097b447980f2a240cf898bd51e62",
    icon: BookOpen,
    external: true,
  },
  {
    label: "Developers",
    href: "https://snowy-spider-404.notion.site/API-3a65097b447980b596f8f8c56e6da0ae",
    icon: Code2,
    external: true,
  },
];

const SOCIAL_LINKS = [
  {
    name: "X",
    href: "https://www.x.com/esds1321",
    icon: FaXTwitter,
  },
  {
    name: "Discord",
    href: "https://discord.gg/esds1321",
    icon: FaDiscord,
  },
  {
    name: "Telegram",
    href: "https://t.me/Esds1321",
    icon: FaTelegram,
  },
  {
    name: "GitHub",
    href: "https://github.com/esds1321",
    icon: FaGithub,
  },
];

export default function LandingNavbar() {
  const [isBrandMenuOpen, setIsBrandMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsBrandMenuOpen(false);
      }
    }

    function onClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsBrandMenuOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header
      ref={containerRef}
      className={`
        ${orbitron.className}
        sticky
        top-0
        z-50
        w-full
        border-b
        border-slate-200/80
        bg-white/85
        backdrop-blur-xl
        transition-colors
        duration-300
        dark:border-slate-800/70
        dark:bg-[#0b0e14]/85
      `}
    >
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 py-3 sm:px-6 md:px-12 md:py-4 lg:px-16">
        {/* Left: Brand Logo Menu (Mobile Only) + Spacer/Logo (Desktop) */}
        <div className="relative flex items-center md:w-48">
          {/* Desktop Logo Link */}
          <Link
            href="/"
            aria-label="ESDS Home"
            className="group hidden items-center md:inline-flex"
          >
            <BrandMark sizeClass="h-7" />
          </Link>

          {/* Mobile Brand Menu Trigger */}
          <button
            type="button"
            onClick={() => setIsBrandMenuOpen((prev) => !prev)}
            aria-expanded={isBrandMenuOpen}
            aria-haspopup="menu"
            aria-label="Open ESDS Brand Menu"
            className="
              group
              inline-flex
              items-center
              gap-1.5
              rounded-xl
              border
              border-slate-200/80
              bg-slate-50/90
              px-2.5
              py-1.5
              text-slate-700
              transition-all
              hover:border-blue-500/40
              hover:bg-slate-100
              active:scale-95
              dark:border-slate-800/80
              dark:bg-[#131823]
              dark:text-slate-200
              dark:hover:bg-[#1a2130]
              md:hidden
            "
          >
            <BrandMark sizeClass="h-5 sm:h-6" />
            <ChevronDown
              size={15}
              className={`
                text-slate-400
                transition-transform
                duration-200
                dark:text-slate-500
                ${isBrandMenuOpen ? "rotate-180 text-blue-500" : ""}
              `}
            />
          </button>

          {/* Dropdown Menu di bawah Logo Brand (Mobile Only) */}
          {isBrandMenuOpen && (
            <div
              role="menu"
              aria-label="Brand Menu"
              className="
                absolute
                left-0
                top-full
                mt-2.5
                w-[min(320px,calc(100vw-2rem))]
                rounded-2xl
                border
                border-slate-200/90
                bg-white/95
                p-3
                shadow-2xl
                shadow-slate-900/15
                backdrop-blur-xl
                dark:border-slate-800/80
                dark:bg-[#0e131f]/95
                dark:shadow-black/50
                md:hidden
              "
            >
              {/* Header di dalam Menu Logo Brand */}
              <div className="mb-2 flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50/90 px-3 py-2 dark:border-slate-800/70 dark:bg-[#131927]">
                <Link
                  href="/"
                  onClick={() => setIsBrandMenuOpen(false)}
                  className="group inline-flex items-center"
                >
                  <BrandMark sizeClass="h-5" />
                </Link>
                <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[11px] font-medium tracking-wider text-blue-600 dark:text-blue-400">
                  Home
                </span>
              </div>

              {/* Daftar Menu */}
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      role="menuitem"
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      onClick={() => setIsBrandMenuOpen(false)}
                      className="
                        flex
                        items-center
                        justify-between
                        rounded-xl
                        px-3
                        py-2.5
                        text-xs
                        font-semibold
                        tracking-wide
                        text-slate-700
                        transition-colors
                        hover:bg-slate-100
                        hover:text-blue-600
                        dark:text-slate-200
                        dark:hover:bg-[#161e2e]
                        dark:hover:text-blue-400
                      "
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-[#1a2234] dark:text-slate-400">
                          <Icon size={16} />
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {item.external && (
                        <ArrowUpRight
                          size={15}
                          className="text-slate-400 dark:text-slate-500"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Sosial & Get Started di dalam Menu Logo Brand */}
              <div className="mt-2.5 flex flex-col gap-3 border-t border-slate-200/80 pt-3 dark:border-slate-800/70">
                <div className="grid grid-cols-4 gap-1.5">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <Link
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        onClick={() => setIsBrandMenuOpen(false)}
                        className="
                          flex
                          h-9
                          items-center
                          justify-center
                          rounded-xl
                          border
                          border-slate-200/80
                          bg-slate-50
                          text-slate-600
                          transition-all
                          hover:border-blue-500/40
                          hover:text-blue-600
                          dark:border-slate-800/70
                          dark:bg-[#131927]
                          dark:text-slate-300
                          dark:hover:text-blue-400
                        "
                      >
                        <Icon size={16} />
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href="/swap"
                  onClick={() => setIsBrandMenuOpen(false)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-1.5
                    rounded-xl
                    bg-gradient-to-r
                    from-blue-600
                    to-blue-500
                    px-4
                    py-2.5
                    text-xs
                    font-semibold
                    tracking-wider
                    text-white
                    shadow-md
                    shadow-blue-500/20
                    transition-all
                    hover:from-blue-500
                    hover:to-blue-400
                  "
                >
                  <span>Get Started</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 lg:text-sm"
              >
                <Icon
                  size={17}
                  className="text-slate-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Desktop Socials & CTA */}
        <div className="hidden items-center gap-5 md:flex">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent transition-all hover:border-slate-200 hover:bg-slate-100 hover:text-blue-600 dark:hover:border-slate-800 dark:hover:bg-[#131823] dark:hover:text-blue-400"
                >
                  <Icon size={18} />
                </Link>
              );
            })}
          </div>

          <Link
            href="/swap"
            className="
              group
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              px-5
              py-2.5
              text-xs
              font-semibold
              tracking-wider
              text-white
              shadow-lg
              shadow-blue-500/20
              transition-all
              duration-300
              hover:scale-[1.02]
              hover:from-blue-500
              hover:to-blue-400
              hover:shadow-blue-500/35
              active:scale-[0.98]
              lg:text-sm
            "
          >
            <span>Get Started</span>
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}