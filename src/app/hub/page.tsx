"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Sprout,
  BookOpen,
  Compass,
  Sparkles,
  MessageCircle,
  Mail,
  ArrowUpRight
} from "lucide-react";
import { InstagramLogo } from "@/components/BrandLogos";

interface HubLinkItem {
  label: string;
  sublabel?: string;
  href: string;
  external?: boolean;
  download?: boolean;
  badgeBg: string;
  badgeText: string;
  icon: React.ReactNode;
}

export default function PersonalHubPage() {
  const hubLinks: HubLinkItem[] = [
    {
      label: "MY 112-PAGE GUIDE: 47 greatest books & life lessons combined (it's free!)",
      sublabel: "instant pdf download · read 1 page, write 1 page",
      href: "/api/download",
      download: true,
      badgeBg: "bg-[#f3e9d2]",
      badgeText: "text-[#785917]",
      icon: <BookOpen className="w-4 h-4" />
    },
    {
      label: "see what's inside the 112-page guide first",
      sublabel: "how it helps you look within & fix your own faults",
      href: "/guide",
      badgeBg: "bg-[#e3eaf4]",
      badgeText: "text-[#284b7a]",
      icon: <Compass className="w-4 h-4" />
    },
    {
      label: "free 2027 purpose guide: what's it all for? (by @danielhursell)",
      sublabel: "led from within · free 52-page workbook & dec 30 live masterclass",
      href: "https://purpose.ledfromwithin.io/?src=ourlife-reset",
      external: true,
      badgeBg: "bg-[#ebe4f5]",
      badgeText: "text-[#4c2e78]",
      icon: <Sparkles className="w-4 h-4" />
    },
    {
      label: "help children & families in palestine (pcrf)",
      sublabel: "urgent medical & humanitarian relief",
      href: "https://www.pcrf.net/",
      external: true,
      badgeBg: "bg-[#dcefe3]",
      badgeText: "text-[#255c3b]",
      icon: <Heart className="w-4 h-4" />
    },
    {
      label: "protect farmers in the west bank",
      sublabel: "community support & land preservation",
      href: "https://chuffed.org/project/protect-farmers-in-the-west-bank",
      external: true,
      badgeBg: "bg-[#f5e3d3]",
      badgeText: "text-[#8c4a19]",
      icon: <Sprout className="w-4 h-4" />
    },
    {
      label: "talk to me directly on instagram",
      sublabel: "@ourlife.reset · dms are open",
      href: "https://instagram.com/ourlife.reset",
      external: true,
      badgeBg: "bg-[#f5dde3]",
      badgeText: "text-[#872942]",
      icon: <MessageCircle className="w-4 h-4" />
    }
  ];

  return (
    <main className="min-h-screen w-full bg-[#f7f4ee] text-[#1c1a17] flex flex-col items-center justify-center px-4 py-12 sm:py-16 selection:bg-[#1c1a17] selection:text-[#f7f4ee]">
      <div className="w-full max-w-lg mx-auto flex flex-col items-center gap-5">
        {/* Profile Avatar */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-white shadow-sm border border-black/5">
          <Image
            src="/logo-with-bg.png"
            alt="ourlife.reset"
            width={112}
            height={112}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name & Personal Bio */}
        <div className="text-center space-y-1.5 px-2">
          <h1 className="font-riviera text-2xl sm:text-3xl font-medium tracking-tight text-[#1c1a17]">
            ourlife.reset
          </h1>
          <p className="text-xs sm:text-sm text-[#6b655c] font-light max-w-sm mx-auto leading-relaxed">
            a personal archive of the greatest books, thinkers, and lessons on human nature.
          </p>
        </div>

        {/* Minimal Social Icons Row */}
        <div className="flex items-center gap-5 py-1">
          <a
            href="https://instagram.com/ourlife.reset"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-[#1c1a17]/65 hover:text-[#1c1a17] transition-colors"
          >
            <InstagramLogo className="w-5 h-5" />
          </a>
          <a
            href="https://youtube.com/@ourlife.reset"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="text-[#1c1a17]/65 hover:text-[#1c1a17] transition-colors"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
              <path d="m10 15 5-3-5-3z" />
            </svg>
          </a>
          <a
            href="mailto:support@ourlifereset.com"
            aria-label="Email"
            className="text-[#1c1a17]/65 hover:text-[#1c1a17] transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile-First Stacked Link Cards */}
        <div className="w-full flex flex-col gap-3 mt-1">
          {hubLinks.map((item, idx) => {
            const cardInner = (
              <>
                <div
                  className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${item.badgeBg} ${item.badgeText}`}
                >
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-xs sm:text-sm font-medium text-[#1c1a17] leading-snug">
                    {item.label}
                  </div>
                  {item.sublabel && (
                    <div className="text-[11px] text-[#787167] font-light mt-0.5 truncate">
                      {item.sublabel}
                    </div>
                  )}
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#1c1a17]/30 group-hover:text-[#1c1a17]/70 transition-colors shrink-0" />
              </>
            );

            const cardClasses =
              "group w-full flex items-center gap-3.5 bg-white/90 hover:bg-white rounded-2xl px-4 py-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] border border-black/[0.04] transition-all duration-200";

            if (item.external || item.download) {
              return (
                <a
                  key={idx}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  download={
                    item.download
                      ? "The_Self_Mastery_Guide_OurlifeReset.pdf"
                      : undefined
                  }
                  className={cardClasses}
                >
                  {cardInner}
                </a>
              );
            }

            return (
              <Link key={idx} href={item.href} className={cardClasses}>
                {cardInner}
              </Link>
            );
          })}
        </div>

        {/* Footer Signature */}
        <p className="text-[11px] text-[#8c857b] font-light mt-6">
          © 2026 ourlife.reset · built brick by brick
        </p>
      </div>
    </main>
  );
}
