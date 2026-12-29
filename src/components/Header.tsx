"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenBooking?: () => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "/services", isPill: false },
    { name: "AI Automation", href: "/operating-system", isPill: false },
    { name: "Websites", href: "/websites", isPill: false },
    { name: "Voice Agents", href: "/voice-agents", isPill: false },
    { name: "Locations", href: "/locations", isPill: false },
    { name: "AEO & GEO", href: "/aeo", isPill: true },
    { name: "Pricing", href: "/pricing", isPill: false },
    { name: "Guides", href: "/guides", isPill: false },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Slim 36px Architectural Top Proof Bar */}
      <div className="h-9 bg-[#131210] border-b border-[#25221F] text-[#C5BDB1] px-4 sm:px-6 flex items-center">
        <div className="w-full max-w-[1320px] mx-auto flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-['JetBrains_Mono']">
          <div className="flex items-center gap-2 truncate min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <Link
              href="/research/2026-enterprise-ai-telephony-benchmark"
              className="truncate hover:text-[#F6EFE2] transition-colors"
            >
              <span className="text-[#F6EFE2] font-semibold">435ms P50 Benchmark</span>{" "}
              <span className="text-[#A89F93]">(CERN Zenodo v2.0.0)</span>
              <span className="hidden md:inline text-[#A89F93]">
                {" "}
                &middot; n8n Automation &middot; Next.js Websites &middot; Private VPC
              </span>
            </Link>
          </div>

          <Link
            href="/pricing"
            className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B88746] hover:bg-[#C5A059] text-[10px] text-[#131210] font-bold transition-colors whitespace-nowrap"
          >
            <span>14-Day Pilot &middot; 5x ROI Hurdle</span>
          </Link>
        </div>
      </div>

      {/* Main Single-Row Navbar: Wide flush at y=0, centered floating frosted pill on scroll */}
      <div
        className={`transition-all duration-300 ${
          scrolled ? "px-3 sm:px-6 pt-2.5" : "px-4 sm:px-6 pt-0 bg-[#F6F4EE]/90 backdrop-blur-md border-b border-[#E2DDD1]/80"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled
              ? "max-w-5xl rounded-full bg-[#FFFFFF]/95 backdrop-blur-xl border border-[#E2DDD1] px-4 sm:px-6 h-14 shadow-[0_14px_40px_-14px_rgba(24,22,20,0.16)]"
              : "max-w-[1320px] h-16"
          }`}
        >
          {/* Official Brand Emblem + Editorial Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group whitespace-nowrap">
            <Image
              src="/images/destix-emblem.png"
              alt="DestiX AI emblem"
              width={26}
              height={26}
              className="w-[26px] h-[26px] object-contain shrink-0"
              priority
            />
            <span aria-label="DestiX AI" className="font-['Instrument_Serif'] text-2xl font-normal tracking-tight text-[#181614]">
              DestiX AI
            </span>
          </Link>

          {/* Center Widely Tracked Single-Row Navigation */}
          <div className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[11px] xl:text-[12px] font-['JetBrains_Mono'] uppercase tracking-[0.06em] text-[#55514B]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              if (link.isPill) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full border text-[11px] font-semibold transition-all ${
                      isActive
                        ? "bg-[#2563EB] text-white border-[#2563EB]"
                        : "border-[#2563EB]/45 text-[#1D4ED8] bg-[#EFF6FF]/80 hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap transition-colors py-1 hover:text-[#181614] ${
                    isActive
                      ? "text-[#181614] font-semibold border-b-2 border-[#2563EB]"
                      : "border-b-2 border-transparent hover:border-[#B88746]/60"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right High-Contrast CTA (Always Single-Line) */}
          <div className="flex items-center gap-2 shrink-0">
            {onOpenBooking ? (
              <button
                type="button"
                onClick={onOpenBooking}
                data-cursor-text="BOOK"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181614] hover:bg-[#2563EB] text-[#F6F4EE] hover:text-white text-xs font-semibold whitespace-nowrap transition-all duration-300 shadow-xs cursor-pointer shrink-0"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            ) : (
              <Link
                href="/contact"
                data-cursor-text="BOOK"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181614] hover:bg-[#2563EB] text-[#F6F4EE] hover:text-white text-xs font-semibold whitespace-nowrap transition-all duration-300 shadow-xs shrink-0"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-[#EDE8DC] text-[#181614] transition-colors cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mx-4 mt-2 bg-[#FFFFFF] border border-[#E2DDD1] rounded-2xl p-4 shadow-2xl flex flex-col gap-1.5 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-xl transition-colors flex items-center justify-between ${
                link.isPill
                  ? "bg-[#EFF6FF] border border-[#2563EB]/30 text-[#1D4ED8] font-semibold"
                  : "text-[#181614] hover:bg-[#F6F4EE]"
              }`}
            >
              <span>{link.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </Link>
          ))}

          <Link
            href="/studio"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#181614] py-2.5 px-3 rounded-xl bg-[#F6F4EE] flex items-center justify-between"
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Voice Studio (435ms)
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
          </Link>

          {onOpenBooking ? (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full mt-1.5 py-3 rounded-xl bg-[#181614] hover:bg-[#2563EB] text-[#F6F4EE] font-semibold text-center flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Book 15-Min Scoping Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          ) : (
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full mt-1.5 py-3 rounded-xl bg-[#181614] text-[#F6F4EE] font-semibold text-center flex items-center justify-center gap-2"
            >
              <span>Book 15-Min Scoping Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;
