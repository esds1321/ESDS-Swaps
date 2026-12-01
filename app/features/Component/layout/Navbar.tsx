"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Orbitron } from "next/font/google";
import {
  Menu,
  X,
  ArrowRightLeft,
  Bot,
  Layers,
  Award,
  Sun,
  Moon,
  QrCode,
  ChevronRight,
  Sparkles,
  ChartNoAxesCombined,
} from "lucide-react";

import NavbarWallet from "./NavbarWallet";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// --------------------------------------------------
// SOCIAL ICONS
// --------------------------------------------------

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
  </svg>
);

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z" />
  </svg>
);

// --------------------------------------------------
// LOGO COMPONENT
// --------------------------------------------------

function BrandLogo({
  sizeClass = "h-6 sm:h-7 md:h-8 lg:h-9",
  zoomClass = "scale-100 origin-left",
  interactive = true,
}: {
  sizeClass?: string;
  zoomClass?: string;
  interactive?: boolean;
}) {
  return (
    <span
      className={`
        relative inline-flex items-center justify-center rounded-lg px-1 py-0.5
        ${
          interactive
            ? "group transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
            : "select-none"
        }
      `}
    >
      {/* Glow biru lembut saat hover (hanya untuk mode interaktif) */}
      {interactive && (
        <span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-lg
            bg-blue-500/0
            blur-lg
            transition-all
            duration-300
            group-hover:scale-105
            group-hover:bg-blue-500/20
            dark:group-hover:bg-blue-400/25
          "
        />
      )}

      {/* Kilau diagonal menyapu saat hover (hanya untuk mode interaktif) */}
      {interactive && (
        <span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-y-0
            -left-1/3
            z-10
            w-1/3
            -skew-x-12
            bg-gradient-to-r
            from-transparent
            via-white/40
            to-transparent
            opacity-0
            transition-all
            duration-500
            ease-out
            group-hover:left-[125%]
            group-hover:opacity-100
          "
        />
      )}

      <img
        src="/logo/EsdsFavicon.png"
        alt="ESDS"
        draggable={false}
        className={`
          relative
          w-auto
          shrink-0
          object-contain
          brightness-0
          dark:brightness-100
          ${
            interactive
              ? "transition-all duration-300 ease-out group-hover:-rotate-1 group-active:scale-95 dark:group-hover:drop-shadow-[0_0_12px_rgba(96,165,250,0.5)]"
              : ""
          }
          ${sizeClass}
          ${zoomClass}
        `}
      />
    </span>
  );
}

// --------------------------------------------------
// NAVIGATION
// --------------------------------------------------

const NAV_ITEMS = [
  {
    name: "Swaps",
    href: "/swap",
    icon: ArrowRightLeft,
    description: "Exchange digital assets",
  },
  {
    name: "Liquidity",
    href: "/pool",
    icon: Layers,
    description: "Provide liquidity",
  },
  {
    name: "Prediction",
    href: "/prediction",
    icon: ChartNoAxesCombined,
    description: "Explore stock prediction markets",
  },
  {
    name: "Pay",
    href: "/pay",
    icon: QrCode,
    description: "Make crypto payments",
  },
  {
    name: "AI Agency",
    href: "/ai",
    icon: Bot,
    description: "Explore AI services",
  },
  {
    name: "Quest",
    href: "/quest",
    icon: Award,
    description: "Earn XP and achievements",
  },
];

const SOCIAL_LINKS = [
  {
    name: "X",
    href: "https://www.x.com/esds1321",
    icon: XIcon,
    hoverClass: "hover:text-slate-900 dark:hover:text-white",
  },
  {
    name: "Discord",
    href: "https://discord.gg/esds1321",
    icon: DiscordIcon,
    hoverClass: "hover:text-[#5865F2]",
  },
  {
    name: "Telegram",
    href: "http://t.me/Esds1321",
    icon: TelegramIcon,
    hoverClass: "hover:text-[#2AABEE]",
  },
];

// --------------------------------------------------
// NAVBAR
// --------------------------------------------------

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close menu after navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close menu with Escape
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      {/* ==================================================
          MAIN NAVBAR
      ================================================== */}

      <header
        className={`
          ${orbitron.className}
          sticky top-0 z-50 w-full overflow-visible
          border-b border-slate-200
          bg-white/90 backdrop-blur-xl
          transition-colors duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]/90
        `}
      >
        <div
          className="
            relative flex h-14 w-full
            items-center justify-between
            gap-2 pl-2 pr-3
            sm:gap-4 sm:pl-3 sm:pr-5
            md:h-16 md:pl-4 md:pr-6
            lg:pl-5 lg:pr-8
          "
        >
          {/* LEFT: Mobile Menu + Logo (paling kiri) */}
          <div className="relative z-10 flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-xl border border-slate-200
                bg-slate-50 text-slate-600
                transition-all duration-200
                hover:border-blue-500/40 hover:bg-slate-100
                active:scale-95
                dark:border-slate-800/60
                dark:bg-[#131823] dark:text-slate-300
                dark:hover:bg-[#1a2130]
                sm:h-10 sm:w-10
                md:hidden
              "
            >
              <Menu size={20} />
            </button>

            {/* Mobile Logo: klik ke beranda */}
            <Link
              href="/"
              aria-label="ESDS Home"
              className="group flex shrink-0 items-center md:hidden"
            >
              <BrandLogo
                sizeClass="h-6 sm:h-7"
                zoomClass="scale-100 origin-left"
                interactive={true}
              />
            </Link>

            {/* Desktop Logo: link ke beranda */}
            <Link
              href="/"
              aria-label="ESDS Home"
              className="group hidden shrink-0 items-center md:flex"
            >
              <BrandLogo
                sizeClass="md:h-7 lg:h-8"
                zoomClass="scale-100 group-hover:scale-[1.03] origin-left"
                interactive={true}
              />
            </Link>
          </div>

          {/* CENTER: Desktop Navigation (tepat di tengah layar) */}
          <nav
            aria-label="Main navigation"
            className="
              hidden items-center justify-center
              gap-1 md:flex
              lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-1.5
            "
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`
                    flex items-center gap-1.5 whitespace-nowrap
                    rounded-xl px-2.5 py-1.5 text-xs font-semibold tracking-wide
                    transition-all duration-200
                    lg:px-3.5 lg:py-2 lg:text-xs
                    ${
                      active
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#131823] dark:hover:text-white"
                    }
                  `}
                >
                  <Icon size={17} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Social + Theme + Wallet */}
          <div className="relative z-10 flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
            {/* Desktop Social Links */}
            <div className="mr-0.5 hidden items-center gap-1 md:flex">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    aria-label={social.name}
                    className={`
                      flex h-8 w-8 items-center justify-center
                      rounded-xl border border-slate-200
                      bg-slate-50 text-slate-500
                      transition-all duration-200
                      hover:border-slate-300 active:scale-95
                      dark:border-slate-800/60
                      dark:bg-[#131823] dark:text-slate-400
                      dark:hover:border-slate-700
                      lg:h-9 lg:w-9
                      ${social.hoverClass}
                    `}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            {/* Theme Toggle */}
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="
                  flex h-8 w-8 shrink-0 items-center justify-center
                  rounded-xl border border-slate-200
                  bg-slate-50 text-slate-600
                  transition-all duration-200
                  hover:border-blue-500/40 hover:bg-slate-100
                  hover:text-slate-900 active:scale-95
                  dark:border-slate-800/60
                  dark:bg-[#131823] dark:text-slate-300
                  dark:hover:bg-[#1a2130]
                  sm:h-9 sm:w-9
                "
              >
                {theme === "dark" ? (
                  <Sun size={17} />
                ) : (
                  <Moon size={17} />
                )}
              </button>
            )}

            <NavbarWallet />
          </div>
        </div>
      </header>

      {/* ==================================================
          MOBILE DRAWER OVERLAY
      ================================================== */}

      <div
        className={`
          fixed inset-0 z-[100]
          md:hidden
          transition-all duration-300
          ${
            mobileOpen
              ? "visible bg-slate-950/50 opacity-100 dark:bg-black/75"
              : "pointer-events-none invisible bg-transparent opacity-0"
          }
        `}
        onClick={() => setMobileOpen(false)}
      >
        {/* Drawer */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(event) => event.stopPropagation()}
          className={`
            ${orbitron.className}
            absolute left-0 top-0
            flex h-[100dvh] w-[min(320px,88vw)]
            flex-col overflow-hidden
            border-r border-slate-200
            bg-white shadow-2xl
            transition-transform duration-300 ease-out
            dark:border-slate-800/60
            dark:bg-[#0b0e14]
            ${
              mobileOpen
                ? "translate-x-0"
                : "-translate-x-full"
            }
          `}
        >
          {/* Drawer Background Decoration */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-[90px]" />

          {/* Drawer Header: klik logo di drawer mobile ke beranda dan tutup drawer */}
          <div
            className="
              relative flex items-center justify-between
              border-b border-slate-200
              px-5 py-4
              dark:border-slate-800/60
            "
          >
            <Link
              href="/"
              aria-label="ESDS Home"
              onClick={() => setMobileOpen(false)}
              className="group flex items-center"
            >
              <BrandLogo
                sizeClass="h-7"
                zoomClass="scale-100 origin-left"
                interactive={true}
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-xl border border-slate-200
                bg-slate-50 text-slate-500
                transition-all duration-200
                hover:border-blue-500/40 hover:bg-slate-100
                hover:text-slate-900 active:scale-95
                dark:border-slate-800/60
                dark:bg-[#131823] dark:text-slate-300
                dark:hover:bg-[#1a2130]
              "
            >
              <X size={18} />
            </button>
          </div>

          {/* Drawer Intro */}
          <div className="relative px-5 pb-3 pt-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-blue-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Explore
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed tracking-normal text-slate-500 dark:text-slate-400">
              Your gateway to decentralized finance.
            </p>
          </div>

          {/* Mobile Navigation */}
          <nav className="relative flex-1 space-y-1 overflow-y-auto px-3 pb-5 pt-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`
                    group relative flex items-center gap-3
                    overflow-hidden rounded-xl
                    border px-3 py-3
                    transition-all duration-200
                    ${
                      active
                        ? "border-blue-500/20 bg-blue-50 text-blue-600 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
                        : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:hover:border-slate-800/60 dark:hover:bg-[#131823]"
                    }
                  `}
                >
                  {/* Active Indicator */}
                  {active && (
                    <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-blue-500" />
                  )}

                  {/* Icon Box */}
                  <div
                    className={`
                      flex h-10 w-10 shrink-0 items-center justify-center
                      rounded-xl transition-colors
                      ${
                        active
                          ? "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
                          : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 dark:bg-[#1a2130] dark:text-slate-400 dark:group-hover:bg-[#202a3b]"
                      }
                    `}
                  >
                    <Icon size={19} />
                  </div>

                  {/* Label */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold tracking-wide">
                      {item.name}
                    </p>

                    <p
                      className={`
                        mt-0.5 text-[10px] tracking-normal
                        ${
                          active
                            ? "text-blue-500/80 dark:text-blue-400/80"
                            : "text-slate-400 dark:text-slate-500"
                        }
                      `}
                    >
                      {item.description}
                    </p>
                  </div>

                  <ChevronRight
                    size={16}
                    className={`
                      shrink-0 transition-all duration-200
                      ${
                        active
                          ? "translate-x-0 text-blue-500"
                          : "-translate-x-1 text-slate-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 dark:text-slate-600"
                      }
                    `}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Drawer Footer */}
          <div
            className="
              relative border-t border-slate-200
              bg-slate-50/80 px-5 pb-6 pt-4
              dark:border-slate-800/60
              dark:bg-[#0d121c]
            "
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Community
              </span>

              <span className="text-[10px] text-slate-400">
                Connect with us
              </span>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-3 gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`
                      flex h-11 items-center justify-center gap-2
                      rounded-xl border border-slate-200
                      bg-white text-slate-500
                      transition-all duration-200
                      hover:border-slate-300
                      active:scale-95
                      dark:border-slate-800/60
                      dark:bg-[#131823] dark:text-slate-400
                      dark:hover:bg-[#1a2130]
                      ${social.hoverClass}
                    `}
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}