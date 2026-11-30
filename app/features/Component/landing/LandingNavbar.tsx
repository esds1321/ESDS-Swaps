"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Menu,
  X,
  Home,
  MapIcon,
  BookOpen,
} from "lucide-react";
import {
  FaDiscord,
  FaGithub,
  FaTelegram,
  FaXTwitter,
} from "react-icons/fa6";

export default function LandingNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className="
        sticky
        top-0
        z-50
        w-full
        border-b
        border-slate-200
        bg-white/85
        backdrop-blur-md
        transition-colors
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]/85
      "
    >
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-4 md:px-12 md:py-5 lg:px-16">
        {/* Placeholder kosong untuk menyeimbangkan sisi kiri agar menu benar-benar di tengah */}
        <div className="hidden md:block md:w-48"></div>

        {/* Navigation Links - Desktop (Ditengah) */}
        <nav className="hidden items-center gap-10 md:flex">
          <Link
            href="/"
            className="group flex items-center gap-2 text-base font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <Home
              size={18}
              className="transition-transform group-hover:-translate-y-0.5"
            />
            <span>Home</span>
          </Link>
          <Link
            href="/roadmap"
            className="group flex items-center gap-2 text-base font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <MapIcon
              size={18}
              className="transition-transform group-hover:-translate-y-0.5"
            />
            <span>Roadmap</span>
          </Link>
          <Link
            href="https://snowy-spider-404.notion.site/ESDS-Swaps-3a65097b447980f2a240cf898bd51e62"
            target="_blank"
            className="group flex items-center gap-2 text-base font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <BookOpen
              size={18}
              className="transition-transform group-hover:-translate-y-0.5"
            />
            <span>Docs</span>
          </Link>

          <Link
            href="https://snowy-spider-404.notion.site/API-3a65097b447980b596f8f8c56e6da0ae"
            target="_blank"
            className="group flex items-center gap-2 text-base font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <BookOpen
              size={18}
              className="transition-transform group-hover:-translate-y-0.5"
            />
            <span>Developers</span>
          </Link>
        </nav>

        {/* Social Icons & Action Button - Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          {/* Social Links */}
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <Link
              href="https://twitter.com/esds1321"
              target="_blank"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              <FaXTwitter size={20} />
            </Link>
            <Link
              href="https://discord.com"
              target="_blank"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              <FaDiscord size={20} />
            </Link>
            <Link
              href="https://telegram.org"
              target="_blank"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              <FaTelegram size={20} />
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              <FaGithub size={20} />
            </Link>
          </div>

          <Link
            href="/swap"
            className="
              group
              relative
              inline-flex
              items-center
              gap-2
              overflow-hidden
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-blue-400
              px-6
              py-3
              text-base
              font-semibold
              text-white
              shadow-lg
              shadow-blue-500/20
              transition-all
              duration-300
              hover:scale-[1.02]
              hover:shadow-blue-500/35
              active:scale-[0.98]
              dark:from-blue-500
              dark:to-blue-400
            "
          >
            <span>Get Started</span>
            <ArrowUpRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#131823] md:hidden"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-6 transition-colors dark:border-slate-800/60 dark:bg-[#0b0e14] md:hidden">
          <div className="flex flex-col gap-6">
            {/* Nav Links */}
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 text-lg font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <Home size={22} />
              <span>Home</span>
            </Link>
            <Link
              href="/roadmap"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 text-lg font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <MapIcon size={22} />
              <span>Roadmap</span>
            </Link>
            <Link
              href="https://snowy-spider-404.notion.site/ESDS-Swaps-3a65097b447980f2a240cf898bd51e62"
              target="_blank"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 text-lg font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <BookOpen size={22} />
              <span>Docs</span>
            </Link>

            <Link
              href="https://snowy-spider-404.notion.site/API-3a65097b447980b596f8f8c56e6da0ae"
              target="_blank"
              onClick={() => setIsMobileMenuOpen(false)}
              className="group flex items-center gap-3 text-lg font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <BookOpen
                size={22}
                className="transition-transform group-hover:-translate-y-0.5"
              />
              <span>Developers</span>
            </Link>

            <div className="mt-2 flex flex-col gap-6 border-t border-slate-200 pt-6 dark:border-slate-800/60">
              {/* Mobile Social Links */}
              <div className="flex items-center justify-center gap-8 text-slate-500 dark:text-slate-400">
                <Link
                  href="https://twitter.com"
                  target="_blank"
                  className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <FaXTwitter size={24} />
                </Link>
                <Link
                  href="https://discord.com"
                  target="_blank"
                  className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <FaDiscord size={24} />
                </Link>
                <Link
                  href="https://telegram.org"
                  target="_blank"
                  className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <FaTelegram size={24} />
                </Link>
                <Link
                  href="https://github.com"
                  target="_blank"
                  className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <FaGithub size={24} />
                </Link>
              </div>

              {/* Mobile Action Button */}
              <Link
                href="/swap"
                onClick={() => setIsMobileMenuOpen(false)}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-blue-600
                  to-blue-400
                  py-3.5
                  text-center
                  text-base
                  font-semibold
                  text-white
                  shadow-md
                  shadow-blue-500/20
                  dark:from-blue-500
                  dark:to-blue-400
                "
              >
                <span>Get Started</span>
                <ArrowUpRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}