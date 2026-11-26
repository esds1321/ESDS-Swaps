"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, X, ArrowRightLeft, Bot, Layers, Award, Sun, Moon, QrCode } from "lucide-react";

import Logo from "@/app/features/Component/common/Logo";
import NavbarWallet from "./NavbarWallet";

// --- Komponen SVG Custom untuk Ikon Sosial Media ---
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

const NAV_ITEMS = [
  { name: "Swap", href: "/swap", icon: ArrowRightLeft },
  { name: "Liquidity", href: "/pool", icon: Layers },
  { name: "Pay", href: "/pay", icon: QrCode },
  { name: "AI Agency", href: "/ai", icon: Bot },
  { name: "Rewards", href: "/reward", icon: Award },
];

const SOCIAL_LINKS = [
  {
    name: "X (Twitter)",
    href: "https://www.x.com/esds1321",
    icon: XIcon,
    hoverClass: "hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800",
  },
  {
    name: "Discord",
    href: "https://discord.gg/esds1321",
    icon: DiscordIcon,
    hoverClass: "hover:text-[#5865F2] hover:bg-[#5865F2]/10 dark:hover:bg-[#5865F2]/20",
  },
  {
    name: "Telegram",
    href: "http://t.me/Esds1321",
    icon: TelegramIcon,
    hoverClass: "hover:text-[#2AABEE] hover:bg-[#2AABEE]/10 dark:hover:bg-[#2AABEE]/20",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Mencegah hidrasi error Theme
  useEffect(() => {
    setMounted(true);
  }, []);

  // Mencegah background website bisa discroll ketika menu HP sedang dibuka
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="
          sticky
          top-0
          z-50
          w-full
          border-b
          border-slate-200
          dark:border-slate-800/60
          bg-white/80
          dark:bg-[#0b0e14]/80
          backdrop-blur-xl
          transition-colors
          duration-300
        "
      >
        <div
          className="
            mx-auto
            flex
            h-16
            md:h-20
            w-full
            max-w-7xl
            items-center
            justify-between
            px-3
            sm:px-5
            md:px-8
            gap-1.5
            sm:gap-4
          "
        >
          {/* LEFT: Tombol Mobile & Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 lg:w-[260px]">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="
                flex
                h-9
                w-9
                sm:h-10
                sm:w-10
                items-center
                justify-center
                rounded-xl
                border
                border-slate-200
                dark:border-slate-800/60
                bg-slate-50
                dark:bg-[#131823]
                text-slate-600
                dark:text-slate-400
                transition-all
                hover:border-blue-500/40
                dark:hover:bg-[#1a2130]
                dark:hover:text-slate-200
                md:hidden
                shrink-0
                active:scale-95
              "
            >
              <Menu size={20} />
            </button>

            {/* Logo scaling dinamis: Sembunyi di HP (hidden), normal di Desktop (md:flex) */}
            <Link
              href="/"
              className="hidden md:flex shrink-0 items-center transform scale-[0.75] sm:scale-90 md:scale-110 origin-left transition-all"
            >
              <Logo />
            </Link>
          </div>

          {/* CENTER: Menu Desktop */}
          <nav
            className="
              hidden
              md:flex
              flex-1
              justify-center
              items-center
              gap-1
              lg:gap-2
              px-2
              lg:px-4
            "
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex
                    items-center
                    gap-2
                    text-sm
                    lg:text-base
                    font-medium
                    transition-all
                    duration-200
                    px-3
                    lg:px-4
                    py-2
                    lg:py-2.5
                    rounded-xl
                    whitespace-nowrap
                    ${
                      active
                        ? "bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 font-semibold"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40"
                    }
                  `}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Sosial Media (Desktop), Theme Toggle & Tombol Connect Wallet */}
          <div className="flex items-center justify-end shrink-0 gap-1.5 sm:gap-2.5 lg:w-auto">
            {/* Social Media Links di Desktop */}
            <div className="hidden md:flex items-center gap-1 mr-0.5">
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
                      flex
                      h-9
                      w-9
                      lg:h-10
                      lg:w-10
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-slate-200
                      dark:border-slate-800/60
                      bg-slate-50
                      dark:bg-[#131823]
                      text-slate-500
                      dark:text-slate-400
                      transition-all
                      duration-200
                      ${social.hoverClass}
                      hover:border-slate-300
                      dark:hover:border-slate-700
                      active:scale-95
                    `}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="
                  flex
                  h-9
                  w-9
                  sm:h-10
                  sm:w-10
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-800/60
                  bg-slate-50
                  dark:bg-[#131823]
                  text-slate-600
                  dark:text-slate-400
                  transition-all
                  hover:border-blue-500/40
                  hover:text-slate-900
                  hover:bg-slate-100
                  dark:hover:bg-[#1a2130]
                  dark:hover:text-slate-200
                  active:scale-95
                  shrink-0
                "
                aria-label="Toggle Dark Mode"
              >
                {theme === "dark" ? (
                  <Sun size={16} className="sm:w-[18px] sm:h-[18px]" />
                ) : (
                  <Moon size={16} className="sm:w-[18px] sm:h-[18px]" />
                )}
              </button>
            )}

            <NavbarWallet />
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`
          fixed
          inset-0
          z-[60]
          bg-slate-900/20
          dark:bg-black/70
          backdrop-blur-sm
          transition-all
          duration-300
          md:hidden
          ${mobileOpen ? "visible opacity-100" : "invisible opacity-0"}
        `}
        onClick={() => setMobileOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`
            absolute
            left-0
            top-0
            h-full
            w-[280px]
            bg-white
            dark:bg-[#0b0e14]
            border-r
            border-slate-200
            dark:border-slate-800/60
            p-5
            transition-transform
            duration-300
            flex
            flex-col
            ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          {/* Header Mobile: Logo & Tombol Close */}
          <div
            className="
              mb-4
              pb-4
              border-b
              border-slate-200
              dark:border-slate-800/60
              flex
              items-center
              justify-between
            "
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center cursor-pointer transform scale-90 origin-left"
            >
              <Logo />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-xl
                border
                border-slate-200
                dark:border-slate-800/60
                bg-slate-50
                dark:bg-[#131823]
                text-slate-500
                dark:text-slate-400
                transition-all
                duration-200
                hover:border-blue-500/40
                hover:bg-slate-200
                dark:hover:bg-[#1a2130]
                hover:text-slate-900
                dark:hover:text-slate-200
                active:scale-95
              "
            >
              <X size={18} />
            </button>
          </div>

          {/* List Menu Navigation */}
          <nav className="space-y-1.5 overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    px-3.5
                    py-2.5
                    text-[15px]
                    font-medium
                    transition-all
                    ${
                      active
                        ? "bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#131823]"
                    }
                  `}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Bagian Bawah: Social Media Links */}
          <div className="mt-auto pt-5 border-t border-slate-200 dark:border-slate-800/60">
            <div className="flex items-center gap-2.5">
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
                      flex
                      h-10
                      flex-1
                      items-center
                      justify-center
                      rounded-xl
                      bg-slate-50
                      dark:bg-[#131823]
                      border
                      border-transparent
                      dark:border-slate-800/40
                      text-slate-500
                      dark:text-slate-400
                      transition-all
                      duration-200
                      ${social.hoverClass}
                      hover:border-slate-200
                      dark:hover:border-slate-700
                      active:scale-95
                    `}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}