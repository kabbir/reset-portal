"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  activePage?: "guide";
}

export default function Navbar({ activePage = "guide" }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-md transition-colors duration-500 bg-[#fbfaf6]/90 text-[#121814]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-3.5 shrink-0 group">
          <Image
            src="/logo-with-bg.png"
            alt="OurLife.Reset Official Logo"
            width={44}
            height={44}
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-none border border-current opacity-90 group-hover:opacity-100 transition-opacity"
            priority
          />
          <div className="flex flex-col">
            <span className="font-riviera text-xs sm:text-sm uppercase tracking-[0.28em] font-medium leading-tight">
              OurLife.Reset
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-light mt-0.5 text-black/50">
              Daily Mindset Guide
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          <Link
            href="/"
            className={`font-riviera text-xs uppercase tracking-[0.25em] transition-all duration-300 py-1 border-b ${
              activePage === "guide"
                ? "border-current opacity-100 font-medium"
                : "border-transparent opacity-50 hover:opacity-100 font-light"
            }`}
          >
            The Guide
          </Link>
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="/api/download"
            download="The_Self_Mastery_Guide_OurlifeReset.pdf"
            className="rr-btn hidden sm:inline-flex items-center gap-2.5 px-6 py-2.5 text-xs font-medium border border-[#121814] text-[#121814] hover:bg-[#121814] hover:text-white"
          >
            <span>Download Free Guide</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-current opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t px-6 py-6 space-y-4 bg-[#fbfaf6] border-black/15 text-[#121814]">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block font-riviera text-xs uppercase tracking-[0.25em] py-2 border-b ${
              activePage === "guide"
                ? "border-current opacity-100 font-medium"
                : "border-black/10 opacity-60"
            }`}
          >
            The Guide
          </Link>

          <div className="pt-2">
            <a
              href="/api/download"
              download="The_Self_Mastery_Guide_OurlifeReset.pdf"
              className="rr-btn flex items-center justify-center gap-2 w-full py-3 text-center text-xs font-medium border border-[#121814] text-[#121814] hover:bg-[#121814] hover:text-white"
            >
              <span>Download Free Guide</span>
            </a>
          </div>
        </div>
      )}
      </header>
      {/* Spacer so fixed navbar never overlaps top page content */}
      <div className="h-16 sm:h-20 w-full shrink-0" />
    </>
  );
}
